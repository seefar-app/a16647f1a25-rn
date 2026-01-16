import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'gradient';
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const variantColors = {
  default: { bg: '#f3f4f6', text: '#4b5563' },
  success: { bg: '#d1fae5', text: '#059669' },
  warning: { bg: '#fef3c7', text: '#d97706' },
  error: { bg: '#fee2e2', text: '#dc2626' },
  info: { bg: '#dbeafe', text: '#2563eb' },
  gradient: { bg: '', text: '#ffffff' },
};

export function Badge({ label, variant = 'default', size = 'md', style }: BadgeProps) {
  const colors = variantColors[variant];
  const padding = size === 'sm' ? { paddingHorizontal: 8, paddingVertical: 4 } : { paddingHorizontal: 12, paddingVertical: 6 };
  const fontSize = size === 'sm' ? 11 : 13;

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={['#f97316', '#ef4444']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.badge, padding, style]}
      >
        <Text style={[styles.text, { color: colors.text, fontSize }]}>{label}</Text>
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }, padding, style]}>
      <Text style={[styles.text, { color: colors.text, fontSize }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
  },
});