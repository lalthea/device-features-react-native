
import React, { useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ActivityIndicator, Image, Modal } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import type { CameraView as CameraViewRef } from 'expo-camera';
import { saveEntry } from '../services/StorageService';
import { getCurrentAddress } from '../services/LocationService';
import { scheduleEntrySavedNotification } from '../services/NotificationService';
import { Entry } from '../types';
import { useTheme } from '../context/ThemeContext';

export const AddEntryScreen: React.FC = () => {
  const [hasPermission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [photoUri, setPhotoUri] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
const cameraRef = useRef<CameraViewRef>(null);
  const navigation = useNavigation();
  const { colors } = useTheme();

  useFocusEffect(
    React.useCallback(() => {
      setPhotoUri('');
      setAddress('');
      setLoading(false);
    }, [])
  );

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ base64: false, quality: 0.8 });
      if (photo) {
        setPhotoUri(photo.uri);
      }
      setShowCamera(false);
      await fetchAddress();
    }
  };

  const fetchAddress = async () => {
    setLoading(true);
    const addr = await getCurrentAddress();
    setAddress(addr);
    setLoading(false);
  };

  const save = async () => {
    if (!photoUri || !address) return;

    const entry: Entry = {
      id: Date.now().toString(),
      photoUri,
      address,
      createdAt: new Date().toISOString(),
    };

    await saveEntry(entry);
    await scheduleEntrySavedNotification(address);
    navigation.goBack();
  };

  if (!hasPermission) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.accent }]} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Camera Permission</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isSaveDisabled = !photoUri || !address || loading;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>New Travel Entry</Text>

      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.preview} />
      ) : (
        <View style={styles.placeholder} />
      )}

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.accent }]} 
        onPress={() => setShowCamera(true)}
        disabled={!!photoUri}
      >
        <Text style={styles.buttonText}>{photoUri ? 'Photo Taken' : 'Take Photo'}</Text>
      </TouchableOpacity>

      {address ? (
        <Text style={[styles.address, { color: colors.text }]}>{address}</Text>
      ) : photoUri ? (
        <Text style={[styles.loadingText, { color: colors.text + '80' }]}>Fetching location...</Text>
      ) : null}

      <TouchableOpacity 
        style={[
          styles.saveButton, 
          { backgroundColor: isSaveDisabled ? colors.card : colors.accent }
        ]} 
        onPress={save}
        disabled={isSaveDisabled}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.saveButtonText}>Save Entry</Text>
        )}
      </TouchableOpacity>

      <Modal visible={showCamera} animationType="slide">
        <SafeAreaView style={styles.cameraContainer}>
          <CameraView style={styles.camera} ref={cameraRef} facing="back" />
          <View style={styles.cameraButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setShowCamera(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  preview: {
    width: 300,
    height: 300,
    borderRadius: 16,
    marginBottom: 16,
  },
  placeholder: {
    width: 300,
    height: 300,
    borderRadius: 16,
    backgroundColor: '#ddd',
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  address: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  loadingText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  saveButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    minWidth: 200,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  cameraButtons: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
  },
  cancelButton: {
    padding: 12,
  },
  cancelText: {
    color: 'white',
    fontSize: 18,
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#000',
  },
});

