import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { colors, toggleTheme, isDark } = useTheme();

  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: colors.accent }]} onPress={toggleTheme}>
      <Text style={styles.icon}>{isDark ? '☀️' : '🌙'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 56,
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
});

