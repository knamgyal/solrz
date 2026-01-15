import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme, coreTokens } from '@yombri/design-tokens';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

import {
  GlassHeroHeader,
  CategoryPill,
  EventCard,
  RSVPButton,
  FAB,
} from '@yombri/ui';

import type { EventCategory } from '@yombri/ui/src/categoryColors';

/* ============================================================
 * Category Definitions
 * ============================================================ */

// UI labels
const categories = ['All', 'Education', 'Social', 'Environment', 'Medical'] as const;

// Mapping UI → domain category
const CATEGORY_MAP: Record<
  Exclude<(typeof categories)[number], 'All'>,
  EventCategory
> = {
  Education: 'education',
  Social: 'social',
  Environment: 'environment',
  Medical: 'medical',
};

export function DiscoverScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>('All');

  const { isDark, themeMode, setThemeMode } = useTheme();

  /* ============================================================
   * Background Gradient
   * ============================================================ */

  const gradientColors = useMemo(
    () =>
      isDark
        ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
        : [coreTokens.gradient.day.start, coreTokens.gradient.day.end],
    [isDark]
  );

  /* ============================================================
   * Mock Events (Domain-Clean)
   * ============================================================ */

  const mockEvents = useMemo(
    () => [
      {
        id: '1',
        title: 'Community Cleanup Day',
        category: 'environment' as EventCategory,
        description:
          'Join us for a city-wide cleanup initiative to make our community beautiful.',
        image: {
          uri: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800',
        },
      },
      {
        id: '2',
        title: 'Food Bank Volunteer',
        category: 'social' as EventCategory,
        description:
          'Help distribute food to families in need at the local food bank.',
        image: {
          uri: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800',
        },
      },
      {
        id: '3',
        title: 'Youth Tutoring Program',
        category: 'education' as EventCategory,
        description:
          'Mentor students and help them succeed in their academic journey.',
        image: {
          uri: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
        },
      },
    ],
    []
  );

  /* ============================================================
   * Filtered Events
   * ============================================================ */

  const filteredEvents =
    selectedCategory === 'All'
      ? mockEvents
      : mockEvents.filter(
          (event) => event.category === CATEGORY_MAP[selectedCategory]
        );

  /* ============================================================
   * Render
   * ============================================================ */

  return (
    <LinearGradient colors={gradientColors} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <StatusBar style={isDark ? 'light' : 'dark'} />

        {/* Header */}
        <View style={styles.headerWrapper}>
          <BlurView
            intensity={isDark ? 30 : 50}
            tint={isDark ? 'dark' : 'light'}
            style={styles.headerBlur}
          >
            <View style={styles.headerContent}>
              <View style={styles.brandRow}>
                <Image
                  source={require('../../assets/logo.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
                <Text
                  style={[
                    styles.brandText,
                    { color: isDark ? '#FFFFFF' : '#2D3436' },
                  ]}
                >
                  yombri
                </Text>
              </View>

              <View style={styles.toggleRow}>
                {(['auto', 'light', 'dark'] as const).map((mode) => {
                  const isActive = themeMode === mode;
                  return (
                    <TouchableOpacity
                      key={mode}
                      onPress={() => setThemeMode(mode)}
                      style={[
                        styles.toggleButton,
                        {
                          backgroundColor: isActive
                            ? '#FF6B6B'
                            : 'rgba(255, 255, 255, 0.15)',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.toggleText,
                          {
                            color: isActive
                              ? '#FFFFFF'
                              : isDark
                              ? '#9CA3AF'
                              : '#2D3436',
                          },
                        ]}
                      >
                        {mode.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </BlurView>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.heroContainer}>
            <GlassHeroHeader
              title="Monthly Impact Goal"
              dailyGoal={30}
              currentProgress={8}
            />
          </View>

          {/* Categories */}
          <View style={styles.categoryContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScrollContent}
            >
              {categories.map((cat) => (
                <CategoryPill
                  key={cat}
                  label={cat}
                  selected={selectedCategory === cat}
                  onPress={() => setSelectedCategory(cat)}
                />
              ))}
            </ScrollView>
          </View>

          {/* Events */}
          {filteredEvents.map((event) => (
            <View key={event.id} style={styles.eventWrapper}>
              <EventCard
                title={event.title}
                category={event.category}
                description={event.description}
                image={event.image}
              />

              <View style={styles.rsvpContainer}>
                <RSVPButton onPress={() => console.log('RSVP', event.id)} />
              </View>
            </View>
          ))}

          <View style={{ height: 100 }} />
        </ScrollView>

        <FAB onPress={() => navigation.navigate('CreateEvent')} />
      </SafeAreaView>
    </LinearGradient>
  );
}

/* ============================================================
 * Styles
 * ============================================================ */

const styles = StyleSheet.create({
  headerWrapper: {
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerBlur: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 32,
    height: 32,
  },
  brandText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 4,
  },
  toggleButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  toggleText: {
    fontSize: 10,
    fontWeight: '700',
  },
  heroContainer: {
    paddingTop: 16,
    marginBottom: 8,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  categoryScrollContent: {
    paddingLeft: 16,
    paddingRight: 32,
  },
  eventWrapper: {
    marginBottom: 16,
  },
  rsvpContainer: {
    paddingHorizontal: 16,
    marginTop: -8,
    marginBottom: 16,
  },
});

