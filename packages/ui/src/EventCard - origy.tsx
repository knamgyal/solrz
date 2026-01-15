import React from 'react';
import { View, Text, Image, ImageSourcePropType, StyleSheet } from 'react-native';

interface EventCardProps {
  image: ImageSourcePropType;
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  index: number;
}

export const EventCard: React.FC<EventCardProps> = ({
  image,
  category,
  categoryColor,
  title,
  description,
}) => {
  return (
    <View style={styles.card}>
      <Image 
        source={image} 
        style={styles.image} 
        resizeMode="cover" 
      />
      
      <View style={styles.content}>
        <View 
          style={[
            styles.categoryBadge,
            { backgroundColor: categoryColor }
          ]}
        >
          <Text style={styles.categoryText}>
            {category}
          </Text>
        </View>
        
        <Text style={styles.title}>
          {title}
        </Text>
        
        <Text 
          style={styles.description}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
    marginHorizontal: 16,
  },
  image: {
    width: '100%',
    height: 192,
  },
  content: {
    padding: 16,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  categoryText: {
    fontWeight: '600',
    fontSize: 12,
    color: '#2D3436',
  },
  title: {
    fontWeight: '600',
    fontSize: 18,
    color: '#2D3436',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#95A5A6',
    opacity: 0.8,
  },
});

