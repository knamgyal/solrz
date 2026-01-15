import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface RSVPButtonProps {
  onPress: () => void;
}

export const RSVPButton: React.FC<RSVPButtonProps> = ({ onPress }) => {
  const [isGoing, setIsGoing] = useState(false);

  const handlePress = () => {
    setIsGoing(!isGoing);
    onPress();
  };

  if (isGoing) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        style={styles.goingButton}
      >
        <Text style={styles.goingText}>
          ✓ Going
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.rsvpWrapper}
      activeOpacity={0.95}
    >
      <LinearGradient
        colors={['#FF6B6B', '#F9A826']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.rsvpText}>
          RSVP
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  goingButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 999,
    alignSelf: 'center',
  },
  goingText: {
    fontWeight: '600',
    fontSize: 15,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  rsvpWrapper: {
    overflow: 'hidden',
    borderRadius: 999,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    alignSelf: 'center',
  },
  gradient: {
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  rsvpText: {
    fontWeight: '600',
    fontSize: 15,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});

