import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import type { TravelEntry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface Props {
  entry: TravelEntry;
  onRemove: (id: string) => void;
}

export default function EntryCard({ entry, onRemove }: Props) {
  const { colors } = useTheme();

  if (typeof entry.photoUri !== 'string' || entry.photoUri.trim() === '') {
    return (
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.placeholder, { color: colors.text }]}>Invalid photo</Text>
      </View>
    );
  }

  const handleRemove = () => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this travel entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onRemove(entry.id),
        },
      ]
    );
  };

  const formattedDate = new Date(entry.createdAt).toLocaleDateString();

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <Image source={{ uri: entry.photoUri }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.address, { color: colors.text }]} numberOfLines={1}>
          {entry.address}
        </Text>
        <Text style={[styles.date, { color: colors.text + '80' }]}>
          {formattedDate}
        </Text>
      </View>
      <TouchableOpacity style={[styles.removeButton, { backgroundColor: '#FF4444' }]} onPress={handleRemove}>
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
  },
  address: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
  },
  removeButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    margin: 16,
    borderRadius: 8,
  },
  removeText: {
    color: 'white',
    fontWeight: '600',
  },
  placeholder: {
    padding: 40,
    textAlign: 'center',
    fontSize: 16,
  },
});

