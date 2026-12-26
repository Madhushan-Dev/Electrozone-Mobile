import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';

export default function ElectroZoneLogo({ size = 72 }) {
  const innerSize = size - 6;
  const iconSize = Math.round(size * 0.48);

  return (
    <View
      style={[
        styles.outerGlow,
        {
          width: size + 16,
          height: size + 16,
          borderRadius: (size + 16) / 2,
        },
      ]}
    >
      <LinearGradient
        colors={GRADIENTS.logoRing}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.ring,
          SHADOWS.cyanGlow,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      >
        <View
          style={[
            styles.innerCircle,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
            },
          ]}
        >
          <Ionicons name="flash" size={iconSize} color={COLORS.cyan} />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerGlow: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34, 211, 238, 0.10)',
  },
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    backgroundColor: '#0C1730',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
