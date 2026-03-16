import type { TravelEntry } from '../types';

export function isValidEntry(entry: Partial<TravelEntry>): boolean {
  return typeof entry.photoUri === 'string' && entry.photoUri.trim() !== '' &&
         typeof entry.address === 'string' && entry.address.trim() !== '';
}

export function isValidId(id: unknown): id is string {
  return typeof id === 'string' && id.trim() !== '';
}

