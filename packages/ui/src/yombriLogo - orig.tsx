import React from 'react';
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@yombri/design-tokens';

interface yombriLogoProps {
  size?: number;
}

export const yombriLogo: React.FC<yombriLogoProps> = ({ size = 32 }) => {
  const { isDark } = useTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FF6B6B" stopOpacity="1" />
          <Stop offset="100%" stopColor="#F9A826" stopOpacity="1" />
        </LinearGradient>
      </Defs>
      
      {/* Outer circle - glass effect */}
      <Circle
        cx="50"
        cy="50"
        r="45"
        fill={isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.3)'}
        stroke="url(#logoGradient)"
        strokeWidth="3"
      />
      
      {/* Inner sun rays design */}
      <Path
        d="M50 20 L50 35 M50 65 L50 80 M20 50 L35 50 M65 50 L80 50 M30 30 L40 40 M60 60 L70 70 M70 30 L60 40 M40 60 L30 70"
        stroke="url(#logoGradient)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      
      {/* Center heart/hands symbol */}
      <Path
        d="M50 55 C50 55, 42 48, 42 42 C42 38, 44 36, 47 36 C49 36, 50 37, 50 37 C50 37, 51 36, 53 36 C56 36, 58 38, 58 42 C58 48, 50 55, 50 55 Z"
        fill="url(#logoGradient)"
      />
      
      {/* Highlight dot for shine effect */}
      <Circle
        cx="58"
        cy="38"
        r="2"
        fill={isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.9)'}
      />
    </Svg>
  );
};

