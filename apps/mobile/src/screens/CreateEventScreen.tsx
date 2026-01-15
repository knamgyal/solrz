import React, { useState } from 'react';
import { 
  ScrollView, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useTheme, coreTokens } from '@yombri/design-tokens';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateEvent'>;

export function CreateEventScreen({ navigation }: Props) {
  const { isDark } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Social');

  const gradientColors = isDark
    ? [coreTokens.gradient.dusk.start, coreTokens.gradient.dusk.end]
    : [coreTokens.gradient.day.start, coreTokens.gradient.day.end];

  const categories = ['Social', 'Education', 'Environment', 'Medical'];

  const handleCreate = () => {
    // TODO: Implement event creation logic
    console.log('Creating event:', { title, description, category });
    navigation.goBack();
  };

  return (
    <LinearGradient colors={gradientColors} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <StatusBar style={isDark ? 'light' : 'dark'} />

        {/* Header */}
        <Animated.View entering={FadeIn.duration(300)} style={styles.headerWrapper}>
          <BlurView
            intensity={isDark ? 30 : 50}
            tint={isDark ? 'dark' : 'light'}
            style={styles.headerBlur}
          >
            <View style={styles.headerContent}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={[styles.backButton, { color: isDark ? '#FFF' : '#2D3436' }]}>
                  ← Back
                </Text>
              </TouchableOpacity>
              <Text style={[styles.headerTitle, { color: isDark ? '#FFF' : '#2D3436' }]}>
                Create Event
              </Text>
              <View style={{ width: 60 }} />
            </View>
          </BlurView>
        </Animated.View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <Animated.View 
            entering={SlideInDown.delay(150).springify()}
            style={styles.formContainer}
          >
            {/* Title Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
                Event Title
              </Text>
              <BlurView
                intensity={20}
                tint={isDark ? 'dark' : 'light'}
                style={styles.inputBlur}
              >
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Community Cleanup Day"
                  placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                  style={[styles.input, { color: isDark ? '#FFF' : '#2D3436' }]}
                />
              </BlurView>
            </View>

            {/* Category Selection */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
                Category
              </Text>
              <View style={styles.categoryRow}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategory(cat)}
                    style={[
                      styles.categoryPill,
                      category === cat && styles.categoryPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        { color: category === cat ? '#FFF' : isDark ? '#9CA3AF' : '#6B7280' },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Description Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? '#E5E7EB' : '#2D3436' }]}>
                Description
              </Text>
              <BlurView
                intensity={20}
                tint={isDark ? 'dark' : 'light'}
                style={[styles.inputBlur, { height: 120 }]}
              >
                <TextInput
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Tell people about your event..."
                  placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                  style={[
                    styles.input,
                    styles.textArea,
                    { color: isDark ? '#FFF' : '#2D3436' },
                  ]}
                  multiline
                  numberOfLines={4}
                />
              </BlurView>
            </View>

            {/* Create Button */}
            <TouchableOpacity
              onPress={handleCreate}
              style={styles.createButtonWrapper}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={['#FF6B6B', '#F9A826']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.createButton}
              >
                <Text style={styles.createButtonText}>Create Event</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ✅ THIS WAS MISSING - StyleSheet definition MUST be here
const styles = StyleSheet.create({
  headerWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerBlur: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  inputBlur: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  input: {
    padding: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryPillActive: {
    backgroundColor: '#F9A826',
    borderColor: '#F9A826',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  createButtonWrapper: {
    marginTop: 16,
    borderRadius: 999,
    overflow: 'hidden',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  createButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  createButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
});

