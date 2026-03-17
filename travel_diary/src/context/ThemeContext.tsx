import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';

interface Theme {
  background: string;
  card: string;
  text: string;
  accent: string;
  danger: string;
}

interface ThemeContextType {
  colors: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const lightTheme: Theme = {
  background: '#F8F4EF',
  card: '#FFFFFF',
  text: '#1C1C1E',
  accent: '#2E86AB',
  danger: '#FF3B30',
};

const darkTheme: Theme = {
  background: '#0E0E12',
  card: '#1C1C1E',
  text: '#F2F2F7',
  accent: '#4FC3F7',
  danger: '#FF453A',
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean>(systemScheme === 'dark');

  useEffect(() => {
    if (systemScheme) {
      setIsDark(systemScheme === 'dark');
    }
  }, [systemScheme]);

  const colors = isDark ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const value = { colors, toggleTheme, isDark };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

