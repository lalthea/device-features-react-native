import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entry } from '../types';

const ENTRIES_KEY = 'travel_entries';

export const getAllEntries = async (): Promise<Entry[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(ENTRIES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading entries:', e);
    return [];
  }
};

export const saveEntry = async (newEntry: Entry): Promise<void> => {
  try {
    const entries = await getAllEntries();
    const updatedEntries = [newEntry, ...entries];
    const jsonValue = JSON.stringify(updatedEntries);
    await AsyncStorage.setItem(ENTRIES_KEY, jsonValue);
  } catch (e) {
    console.error('Error saving entry:', e);
  }
};

export const deleteEntry = async (id: string): Promise<void> => {
  try {
    const entries = await getAllEntries();
    const updatedEntries = entries.filter(entry => entry.id !== id);
    const jsonValue = JSON.stringify(updatedEntries);
    await AsyncStorage.setItem(ENTRIES_KEY, jsonValue);
  } catch (e) {
    console.error('Error deleting entry:', e);
  }
};

