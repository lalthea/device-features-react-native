import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, Dimensions } from 'react-native';
import { Entry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface Props {
  entry: Entry;
  onDelete: (id: string) => void;
}

const { width } = Dimensions.get('window');

export const EntryCard: React.FC<Props> = ({ entry, onDelete }) => {
  const { colors } = useTheme();

  const handleDelete = () => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this travel entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(entry.id) },
      ]
    );
  };

  const date = new Date(entry.createdAt).toLocaleDateString();

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <Image source={{ uri: entry.photoUri }} style={styles.photo} />
      <View style={styles.info}>
        <Text style={[styles.address, { color: colors.text }]} numberOfLines={2}>
          {entry.address}
        </Text>
        {entry.note && (
          <Text style={[styles.note, { color: colors.text + '99' }]} numberOfLines={1}>
            "{entry.note}"
          </Text>
        )}
        <Text style={[styles.date, { color: colors.text + '80' }]}>{date}</Text>
      </View>

      <TouchableOpacity style={[styles.deleteButton, { backgroundColor: colors.danger }]} onPress={handleDelete}>
        <Text style={styles.deleteText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  note: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 4,
  },

  info: {
    flex: 1,
  },
  address: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
  },
  deleteButton: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default EntryCard;

