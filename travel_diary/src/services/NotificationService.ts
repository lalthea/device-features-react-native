import * as Notifications from 'expo-notifications';

export async function scheduleEntrySavedNotification(address: string): Promise<void> {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Travel Entry Saved! ✈️',
        body: `Your entry at ${address} has been saved.`,
      },
      trigger: null,
    });
  } catch (error) {
    console.error('Notification error:', error);
    // Silent fail if notifications denied
  }
}

