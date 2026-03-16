import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TravelEntry } from '../types';
import { isValidEntry } from '../utils/validators';

const ENTRIES_KEY = 'travel_entries';

export async function getAllEntries(): Promise<TravelEntry[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(ENTRIES_KEY);
    if (jsonValue == null) {
      return [];
    }
    const entries = JSON.parse(jsonValue);
    if (Array.isArray(entries)) {
      return entries;
    }
    return [];
  } catch (error) {
    console.error('Failed to read entries:', error);
    return [];
  }
}

export async function saveEntry(entry: TravelEntry): Promise<void> {
  if (!isValidEntry(entry)) {
    throw new Error('Invalid entry: photoUri and address required');
  }
  try {
    const entries = await getAllEntries();
    const updatedEntries = [...entries, entry];
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Failed to save entry:', error);
    throw error;
  }
}

export async function deleteEntry(id: string): Promise<void> {
  if (!isValidId(id)) {
    throw new Error('Invalid ID');
  }
  try {
    const entries = await getAllEntries();
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Failed to delete entry:', error);
    throw error;
  }
}

