import * as Location from 'expo-location';

export const getCurrentAddress = async (): Promise<string> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return 'Permission denied';
    }

    const { coords } = await Location.getCurrentPositionAsync({ 
      accuracy: Location.Accuracy.High 
    });

    const location = await Location.reverseGeocodeAsync({
      latitude: coords.latitude,
      longitude: coords.longitude,
    });

    if (location.length > 0) {
      const loc = location[0];
      const addressParts = [
        loc.name,
        loc.street,
        loc.city,
        loc.region,
        loc.country,
        loc.postalCode,
      ].filter(Boolean);
      return addressParts.join(', ') || 'Unknown location';
    }
    return 'Address unavailable';
  } catch (error) {
    console.error('Error getting address:', error);
    return 'Address unavailable';
  }
};

