import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const scheduleEntrySavedNotification = async (address: string): Promise<void> => {
  if (__DEV__) {
    console.log('Local notification saved entry at', address);
    return;
  }

  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      return;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('travel_diary', {
        name: 'Travel Diary Notifications',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Travel Entry Saved! ✈️',
        body: `Your entry at ${address} has been saved.`,
      },
      trigger: null,
    });
  } catch (error) {
    console.error('Error scheduling notification:', error);
  }
};

