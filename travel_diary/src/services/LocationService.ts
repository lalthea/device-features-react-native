import * as Location from 'expo-location';

export async function getCurrentAddress(): Promise<string> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return 'Location permission denied';
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const geoResults = await Location.reverseGeocodeAsync({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });

    if (geoResults.length === 0) {
      return 'Address unavailable';
    }

    const { street, streetNumber, city, country } = geoResults[0];
    return `${street} ${streetNumber || ''}, ${city}, ${country}`.trim();
  } catch (error) {
    console.error('Location error:', error);
    return 'Address unavailable';
  }
}

