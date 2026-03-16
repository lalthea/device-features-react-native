import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import * as Camera from 'expo-camera';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

export function usePermissions() {
  const [cameraGranted, setCameraGranted] = useState<boolean | null>(null);
  const [locationGranted, setLocationGranted] = useState<boolean | null>(null);
  const [notificationGranted, setNotificationGranted] = useState<boolean | null>(null);

  const requestCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync() as any;
    if (status === 'granted') {
      setCameraGranted(true);
    } else {
      setCameraGranted(false);
      Alert.alert(
        'Camera Permission Needed',
        'Camera access is required to take travel photos. Please enable in settings.',
        [{ text: 'OK' }]
      );
    }
  };

  const requestLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      setLocationGranted(true);
    } else {
      setLocationGranted(false);
      Alert.alert(
        'Location Permission Needed',
        'Location access is required for address geocoding. Please enable in settings.',
        [{ text: 'OK' }]
      );
    }
  };

  const requestNotification = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status === 'granted') {
      setNotificationGranted(true);
    } else {
      setNotificationGranted(false);
      Alert.alert(
        'Notification Permission Needed',
        'Notifications inform you when entries are saved. Please enable in settings.',
        [{ text: 'OK' }]
      );
    }
  };

  const requestAll = async () => {
    await Promise.all([requestCamera(), requestLocation(), requestNotification()]);
  };

  useEffect(() => {
    requestAll();
  }, []);

  return {
    cameraGranted,
    locationGranted,
    notificationGranted,
    requestAll,
  };
}

