import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import {
  getCategoryColor,
  getCategoryLabel,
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
  // ✅ Centralized, runtime-safe, dev-warned access
  const accentColor = getCategoryColor(category);
  const label = getCategoryLabel(category);

  return (
    <View style={styles.card}>
      {image ? (
        <Image source={image} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]} />
      )}

      <View style={styles.content}>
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

