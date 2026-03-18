import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EntryCard } from '../components/EntryCard';
import { ThemeToggle } from '../components/ThemeToggle';
import { getAllEntries, deleteEntry } from '../services/StorageService';
import { Entry } from '../types';
import { useTheme } from '../context/ThemeContext';

export const HomeScreen: React.FC = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const navigation = useNavigation();
  const { colors } = useTheme();

  const loadEntries = async () => {
    const loaded = await getAllEntries();
    setEntries(loaded);
  };

  useEffect(() => {
    loadEntries();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const handleDelete = async (id: string) => {
    await deleteEntry(id);
    loadEntries();
  };

  const addEntry = () => {
    navigation.navigate('AddEntry' as never);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Travel Diary</Text>
        <View style={styles.headerButtons}>
          <ThemeToggle />
          <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.accent }]} onPress={addEntry}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {entries.length === 0 ? (
        <View style={[styles.emptyContainer, { backgroundColor: colors.card }]}>
          <Text style={[styles.emptyText, { color: colors.text }]}>No entries yet. ✈️</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <EntryCard entry={item} onDelete={handleDelete} />}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  addButton: {
    borderRadius: 12,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    margin: 32,
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
  },
  list: {
    padding: 16,
  },
});

