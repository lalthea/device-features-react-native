import { Entry } from '../types';

export const isValidEntry = (entry: Entry): boolean => {
  return !!entry.photoUri && !!entry.address;
};

export const isValidId = (id: string): boolean => {
  return typeof id === 'string' && id.length > 0;
};

