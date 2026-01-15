import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme, coreTokens } from '@yombri/design-tokens';
import type { MainTabParamList } from './types';

import { DiscoverScreen } from '../screens/DiscoverScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

function ComingSoonScreen({ title }: { title: string }) {
  const { isDark } = useTheme();

  const gradientColors = isDark
    ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
    : [coreTokens.gradient.day.start, coreTokens.gradient.day.end];

  return (
    <View style={styles.flex}>
      <LinearGradient colors={gradientColors} style={StyleSheet.absoluteFillObject} />
      <View style={styles.placeholder}>
        <Text style={[styles.placeholderTitle, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
          {title}
        </Text>
        <Text style={{ color: isDark ? '#9CA3AF' : '#95A5A6', marginTop: 6 }}>
          Coming Soon
        </Text>
      </View>
    </View>
  );
}

function MyEventsScreen() {
  return <ComingSoonScreen title="My Events" />;
}

function ActivityScreen() {
  return <ComingSoonScreen title="Activity Feed" />;
}

function ProfileScreen() {
  return <ComingSoonScreen title="Profile" />;
}

export function MainTabs() {
  const { isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: isDark ? '#FBBF24' : '#FF6B6B',
        tabBarInactiveTintColor: isDark ? 'rgba(229,231,235,0.7)' : 'rgba(45,52,54,0.6)',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 1,
          borderTopColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          elevation: 0,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={40}
            tint={isDark ? 'dark' : 'light'}
            style={StyleSheet.absoluteFillObject}
          />
        ),
      }}
    >
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>🔍</Text>,
        }}
      />
      <Tab.Screen
        name="MyEvents"
        component={MyEventsScreen}
        options={{
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>📅</Text>,
        }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>⚡</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

