import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { storage, STORAGE_KEYS, syncStorage } from './storage';

export type ThemeMode = 'auto' | 'light' | 'dark';
export type ColorScheme = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;

  colorScheme: ColorScheme;
  isDark: boolean;

  sunsetTransition: boolean;
  setSunsetTransition: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const SUNSET_TRANSITION_DEFAULT = true;

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useRNColorScheme();

  // --------------------------
  // State
  // --------------------------
  const [themeMode, setThemeModeState] = useState<ThemeMode>('auto');
  const [sunsetTransition, setSunsetTransitionState] = useState<boolean>(SUNSET_TRANSITION_DEFAULT);
  const [isReady, setIsReady] = useState(false); // To avoid FOUC

  // --------------------------
  // Load saved preferences
  // --------------------------
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        if (syncStorage) {
          // Ultra-fast sync read if using MMKV
          const savedTheme = syncStorage.getStringSync(STORAGE_KEYS.THEME_MODE) as ThemeMode | null;
          const savedSunset = syncStorage.getBooleanSync(STORAGE_KEYS.SUNSET_TRANSITION);

          if (savedTheme === 'auto' || savedTheme === 'light' || savedTheme === 'dark') {
            setThemeModeState(savedTheme);
          }

          if (savedSunset !== null) {
            setSunsetTransitionState(savedSunset);
          }
        } else {
          // Async fallback (AsyncStorage in Expo Go)
          const [savedTheme, savedSunset] = await Promise.all([
            storage.getString(STORAGE_KEYS.THEME_MODE),
            storage.getBoolean(STORAGE_KEYS.SUNSET_TRANSITION),
          ]);

          if (savedTheme === 'auto' || savedTheme === 'light' || savedTheme === 'dark') {
            setThemeModeState(savedTheme);
          }

          if (savedSunset !== null) {
            setSunsetTransitionState(savedSunset);
          }
        }
      } finally {
        setIsReady(true);
      }
    };

    loadPreferences();
  }, []);

  // --------------------------
  // Derived state
  // --------------------------
  const colorScheme: ColorScheme =
    themeMode === 'auto'
      ? systemColorScheme ?? 'light'
      : themeMode === 'dark'
      ? 'dark'
      : 'light';

  const isDark = colorScheme === 'dark';

  // --------------------------
  // Update themeMode and sunsetTransition
  // --------------------------
  const setThemeMode = async (mode: ThemeMode) => {
    setThemeModeState(mode);
    try {
      await storage.setString(STORAGE_KEYS.THEME_MODE, mode);
    } catch (error) {
      console.warn('Failed to save themeMode:', error);
    }
  };

  const setSunsetTransition = async (enabled: boolean) => {
    setSunsetTransitionState(enabled);
    try {
      await storage.setBoolean(STORAGE_KEYS.SUNSET_TRANSITION, enabled);
    } catch (error) {
      console.warn('Failed to save sunsetTransition:', error);
    }
  };

  // --------------------------
  // Memoized context
  // --------------------------
  const value = useMemo<ThemeContextType>(
    () => ({
      themeMode,
      setThemeMode,
      colorScheme,
      isDark,
      sunsetTransition,
      setSunsetTransition,
    }),
    [themeMode, colorScheme, isDark, sunsetTransition]
  );

  // --------------------------
  // Avoid FOUC by waiting for storage load
  // --------------------------
  if (!isReady) return null; // Could replace with a splash screen or <View style={{flex:1}} />

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

