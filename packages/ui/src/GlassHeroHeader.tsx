import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@yombri/design-tokens';

type GlassHeroHeaderProps = {
  title: string;
  dailyGoal: number;
  currentProgress: number;
};

export const GlassHeroHeader: React.FC<GlassHeroHeaderProps> = ({
  title,
  dailyGoal,
  currentProgress,
}) => {
  const { isDark } = useTheme();
  const pct = Math.min((currentProgress / dailyGoal) * 100, 100);

  return (
    <View style={styles.container}>
      <BlurView
        tint={isDark ? 'dark' : 'light'}
        intensity={isDark ? 35 : 55}
        style={styles.blur}
      >
        <View
          style={[
            styles.inner,
            {
              backgroundColor: isDark ? 'rgba(17,24,39,0.25)' : 'rgba(255,255,255,0.18)',
              borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.45)',
            },
          ]}
        >
          <Text style={[styles.title, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
            {title}
          </Text>

          <View style={styles.ringWrap}>
            <View
              style={[
                styles.ringBase,
                { borderColor: isDark ? 'rgba(255,122,122,0.22)' : 'rgba(255,107,107,0.22)' },
              ]}
            />
            <View
              style={[
                styles.ringArc,
                {
                  borderColor: isDark ? '#FF7A7A' : '#FF6B6B',
                  transform: [{ rotate: `${(pct / 100) * 360}deg` }],
                },
              ]}
            />
            <View style={styles.ringCenter}>
              <Text style={[styles.value, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
                {currentProgress}
              </Text>
              <Text style={[styles.sub, { color: isDark ? '#9CA3AF' : '#95A5A6' }]}>
                of {dailyGoal}
              </Text>
            </View>
          </View>
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    borderRadius: 32,
    overflow: 'hidden',
  },
  blur: {
    padding: 16,
  },
  inner: {
    borderRadius: 28,
    borderWidth: 1,
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 14,
    letterSpacing: -0.2,
  },
  ringWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 136,
  },
  ringBase: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 8,
  },
  ringArc: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 8,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  ringCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
  },
  sub: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
  },
});

