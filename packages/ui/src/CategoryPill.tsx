import React from 'react';
import { Pressable, Text } from 'react-native';

type CategoryPillProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  selected = false,
  onPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
      className={`px-4 py-2 rounded-full border ${
        selected
          ? 'bg-action-primary/15 border-action-primary'
          : 'bg-glass/40 border-white/20'
      }`}
    >
      <Text
        className={
          selected
            ? 'text-action-primary font-semibold'
            : 'text-text-primary'
        }
      >
        {label}
      </Text>
    </Pressable>
  );
};

