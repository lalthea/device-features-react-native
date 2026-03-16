import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, SafeAreaView, ActivityIndicator, Image,} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { TravelEntry } from '../types';
import type { NativeStackNavigationProp } from '@react-navigation/native' as any;
import type { RootStackParamList } from '../types';
import { useNavigation } from '@react-navigation/native';
import { CameraView } from 'expo-camera';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { getCurrentAddress } from '../services/LocationService';
import { saveEntry } from '../services/StorageService';
import { scheduleEntrySavedNotification } from '../services/NotificationService';
import { isValidEntry } from '../utils/validators';
import { useTheme } from '../context/ThemeContext';
import { usePermissions } from '../hooks/usePermissions';

export default function AddEntryScreen() {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [address, setAddress] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const cameraRef = useRef<CameraView>(null);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'AddEntry'>>();
  const { colors } = useTheme();
  const { cameraGranted, locationGranted } = usePermissions();

  const resetState = () => {
    setPhotoUri(null);
    setAddress('');
    setIsFetching(false);
    setIsSaving(false);
  };

  useFocusEffect(
    React.useCallback(() => {
      resetState();
    }, [])
  );

  const takePicture = async () => {
    if (cameraGranted !== true) {
      Alert.alert('Camera Permission', 'Camera permission is required to take photos. Please grant permission.');
      return;
    }

    if (!cameraRef.current) {
      Alert.alert('Camera Error', 'Camera not ready.');
      return;
    }

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      setPhotoUri(photo.uri);
      if (!locationGranted) {
        setAddress('Location unavailable');
        return;
      }
      setIsFetching(true);
      const currentAddress = await getCurrentAddress();
      setAddress(currentAddress);
      setIsFetching(false);
    } catch (error) {
      Alert.alert('Camera Error', 'Failed to take photo. Please try again.');
    }
  };

  const handleSave = async () => {
    if (!photoUri || !address || isSaving) return;

    const entry: TravelEntry = {
      id: Date.now().toString(),
      photoUri: photoUri,
      address,
      createdAt: new Date().toISOString(),
    };

    if (!isValidEntry(entry)) {
      Alert.alert('Invalid Entry', 'Photo and address are required.');
      return;
    }

    try {
      setIsSaving(true);
      await saveEntry(entry);
      await scheduleEntrySavedNotification(address);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Save Error', 'Failed to save entry. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const hasValidData = !!photoUri && !!address && !isFetching && !isSaving;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={[styles.backText, { color: colors.accent }]}>Cancel</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>New Entry</Text>
        <View style={styles.placeholder} />
      </View>

      {photoUri ? (
        <View style={styles.previewContainer}>
          <Image source={{ uri: photoUri }} style={styles.previewImage} />
        </View>
      ) : (
        <View style={styles.cameraContainer}>
          <CameraView 
            style={styles.camera} 
            ref={cameraRef}
            facing="back"
          />
          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.addressContainer}>
        <Text style={[styles.label, { color: colors.text }]}>Location:</Text>
        {isFetching ? (
          <ActivityIndicator color={colors.accent} />
        ) : (
          <Text style={[styles.address, { color: colors.text }]} numberOfLines={2}>
            {address || 'Fetching address...'}
          </Text>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          { backgroundColor: hasValidData ? colors.accent : '#ccc' },
          !hasValidData && styles.disabledButton,
        ]}
        onPress={handleSave}
        disabled={!hasValidData}
      >
        <Text style={styles.saveText}>
          {isSaving ? 'Saving...' : 'Save Entry'}
        </Text>
        {isSaving && <ActivityIndicator style={styles.saveSpinner} color="white" />}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    fontSize: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  placeholder: {
    width: 60,
  },
  cameraContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  captureButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'white',
  },
  previewContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  previewImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  addressContainer: {
    padding: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    lineHeight: 22,
  },
  saveButton: {
    margin: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  saveText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  saveSpinner: {
    marginLeft: 12,
  },
});
