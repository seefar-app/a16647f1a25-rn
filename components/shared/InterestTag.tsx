import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

interface InterestTagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  size?: 'sm' | 'md';
  style?: ViewStyle;
  shared?: boolean;
}

export function InterestTag({
  label,
  selected = false,
  onPress,
  size = 'md',
  style,
  shared = false,
}: InterestTagProps) {
  const theme = useTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const padding = size === 'sm' 
    ? { paddingHorizontal: 10, paddingVertical: 6 } 
    : { paddingHorizontal: 14, paddingVertical: 8 };
  const fontSize = size === 'sm' ? 12 : 14;

  if (selected || shared) {
    return (
      <Pressable onPress={handlePress} style={style}>
        <LinearGradient
          colors={['#f97316', '#ef4444']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.tag, padding]}
        >
          <Text style={[styles.text, { color: '#ffffff', fontSize }]}>
            {shared ? '✓ ' : ''}{label}
          </Text>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.tag,
        {
          backgroundColor: theme.backgroundSecondary,
          borderWidth: 1,
          borderColor: theme.border,
        },
        padding,
        style,
      ]}
    >
      <Text style={[styles.text, { color: theme.text, fontSize }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  text: {
    fontWeight: '500',
  },
});