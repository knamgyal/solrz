import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, coreTokens } from '@yombri/design-tokens';
import type { MainTabParamList } from './types';
import { DiscoverScreen } from '../screens/DiscoverScreen';

const Tab = createBottomTabNavigator<MainTabParamList>(); // ✅ Added type

// Placeholder components
function MyEventsScreen() {
  const { isDark } = useTheme();
  const gradientColors = isDark
    ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
    : [coreTokens.gradient.day.start, coreTokens.gradient.day.end];

  return (
    <LinearGradient colors={gradientColors} style={{ flex: 1 }}>
      <View style={styles.placeholder}>
        <Text style={[styles.placeholderTitle, { color: isDark ? '#FFFFFF' : '#2D3436' }]}>
          My Events
        </Text>
        <Text style={{ color: isDark ? '#9CA3AF' : '#95A5A6', marginTop: 8 }}>
          Coming Soon
        </Text>
      </View>
    </LinearGradient>
  );
}

function ActivityScreen() {
  const { isDark } = useTheme();
  const gradientColors = isDark
    ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
    : [coreTokens.gradient.day.start, coreTokens.gradient.day.end];

  return (
    <LinearGradient colors={gradientColors} style={{ flex: 1 }}>
      <View style={styles.placeholder}>
        <Text style={[styles.placeholderTitle, { color: isDark ? '#FFFFFF' : '#2D3436' }]}>
          Activity Feed
        </Text>
        <Text style={{ color: isDark ? '#9CA3AF' : '#95A5A6', marginTop: 8 }}>
          Coming Soon
        </Text>
      </View>
    </LinearGradient>
  );
}

function ProfileScreen() {
  const { isDark } = useTheme();
  const gradientColors = isDark
    ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
    : [coreTokens.gradient.day.start, coreTokens.gradient.day.end];

  return (
    <LinearGradient colors={gradientColors} style={{ flex: 1 }}>
      <View style={styles.placeholder}>
        <Text style={[styles.placeholderTitle, { color: isDark ? '#FFFFFF' : '#2D3436' }]}>
          Profile
        </Text>
        <Text style={{ color: isDark ? '#9CA3AF' : '#95A5A6', marginTop: 8 }}>
          Coming Soon
        </Text>
        {/* 
          TODO: Phase 2 - MVP Features
          - User profile settings
          - Customizable goal period (Daily/Weekly/Monthly)
          - Goal target customization
          - Notification preferences
          - Theme preferences persistence
        */}
      </View>
    </LinearGradient>
  );
}

export function MainTabs() {
  const { isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: isDark ? '#9CA3AF' : '#95A5A6',
        tabBarBackground: () => (
          <BlurView
            tint={isDark ? 'dark' : 'light'}
            intensity={80}
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarStyle: {
          backgroundColor: 'transparent',
          position: 'absolute',
          borderTopColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          tabBarLabel: 'Discover',
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>🔍</Text>,
        }}
      />
      <Tab.Screen
        name="MyEvents"
        component={MyEventsScreen}
        options={{
          tabBarLabel: 'My Events',
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>📅</Text>,
        }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{
          tabBarLabel: 'Activity',
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>⚡</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // ✅ Fixed: removed invalid itemsCenter
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  }
});

