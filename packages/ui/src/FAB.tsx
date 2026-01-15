import React from 'react';
import { Pressable, Text } from 'react-native';

type FABProps = {
  onPress: () => void;
  label?: string;
};

export const FAB: React.FC<FABProps> = ({ onPress, label = '+' }) => {
  return (
    <Pressable
      onPress={onPress}
      className="
        absolute bottom-20 right-5
        w-16 h-16 rounded-full
        items-center justify-center
        bg-action-primary
        shadow-glow
        android:elevation-5
        active:scale-95
      "
    >
      <Text className="text-white text-3xl">{label}</Text>
    </Pressable>
  );
};

