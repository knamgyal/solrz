import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '@yombri/design-tokens';

interface yombriLogoProps {
  size?: number;
}

export const yombriLogo: React.FC<yombriLogoProps> = ({ size = 32 }) => {
  const { isDark } = useTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="15" fill={isDark ? '#111827' : '#FFFFFF'} />
      <Circle cx="16" cy="16" r="6" fill={isDark ? '#FBBF24' : '#F9A826'} />
    </Svg>
  );
};

