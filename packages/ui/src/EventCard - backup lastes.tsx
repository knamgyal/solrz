import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
// Ensure these are exported as 'export const' in your categoryColors file
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  EventCategory,
} from './categoryColors';

interface EventCardProps {
  image?: any;
  category?: EventCategory;
  title?: string;
  description?: string;
}

export const EventCard: React.FC<EventCardProps> = ({
  image,
  category,
  title,
  description,
}) => {
  // FIX: Use optional chaining (?.) to access the object safely.
  // If CATEGORY_COLORS is undefined, this simply falls back to '#E5E7EB' instead of crashing.
  const accentColor = (category && CATEGORY_COLORS?.[category]) || '#E5E7EB';

  const label = (category && CATEGORY_LABELS?.[category]) || 'General';

  return (
    <View style={styles.card}>
      {image ? (
        <Image source={image} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]} />
      )}

      <View style={styles.content}>
        {/* Pass the safe accentColor here */}
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
          <Text style={styles.badgeText}>{label}</Text>
        </View>

        {title && <Text style={styles.title}>{title}</Text>}
        {description && (
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  placeholder: {
    backgroundColor: '#E5E7EB',
  },
  content: {
    padding: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#111827',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
  },
});
