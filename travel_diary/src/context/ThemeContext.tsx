import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useColorScheme } from 'react-native';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: {
    background: string;
    text: string;
    card: string;
    accent: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemTheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemTheme === 'dark');

  useEffect(() => {
    setIsDark(systemTheme === 'dark');
  }, [systemTheme]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const colors = isDark
    ? {
        background: '#121212',
        text: '#F0F0F0',
        card: '#1E1E1E',
        accent: '#4FC3F7',
      }
    : {
        background: '#FFFFFF',
        text: '#1A1A1A',
        card: '#F5F5F5',
        accent: '#2E86AB',
      };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

