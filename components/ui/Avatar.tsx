import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBorder?: boolean;
  online?: boolean;
  verified?: boolean;
  style?: ViewStyle;
}

const sizeMap = {
  xs: 32,
  sm: 40,
  md: 56,
  lg: 72,
  xl: 120,
};

export function Avatar({
  source,
  name,
  size = 'md',
  showBorder = false,
  online,
  verified,
  style,
}: AvatarProps) {
  const theme = useTheme();
  const dimension = sizeMap[size];
  const fontSize = dimension * 0.4;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const content = source ? (
    <Image
      source={{ uri: source }}
      style={[
        styles.image,
        { width: dimension, height: dimension, borderRadius: dimension / 2 },
      ]}
      contentFit="cover"
      transition={300}
    />
  ) : (
    <LinearGradient
      colors={['#f97316', '#ef4444']}
      style={[
        styles.fallback,
        { width: dimension, height: dimension, borderRadius: dimension / 2 },
      ]}
    >
      <Text style={[styles.initials, { fontSize }]}>
        {name ? getInitials(name) : '?'}
      </Text>
    </LinearGradient>
  );

  return (
    <View style={[styles.container, style]}>
      {showBorder ? (
        <LinearGradient
          colors={['#f97316', '#ef4444', '#ec4899']}
          style={[
            styles.border,
            {
              width: dimension + 6,
              height: dimension + 6,
              borderRadius: (dimension + 6) / 2,
            },
          ]}
        >
          <View
            style={[
              styles.innerBorder,
              {
                width: dimension + 2,
                height: dimension + 2,
                borderRadius: (dimension + 2) / 2,
                backgroundColor: theme.background,
              },
            ]}
          >
            {content}
          </View>
        </LinearGradient>
      ) : (
        content
      )}
      {online !== undefined && (
        <View
          style={[
            styles.status,
            {
              backgroundColor: online ? '#10b981' : '#9ca3af',
              borderColor: theme.background,
              width: dimension * 0.25,
              height: dimension * 0.25,
              borderRadius: (dimension * 0.25) / 2,
            },
          ]}
        />
      )}
      {verified && (
        <View
          style={[
            styles.verified,
            {
              backgroundColor: '#3b82f6',
              width: dimension * 0.3,
              height: dimension * 0.3,
              borderRadius: (dimension * 0.3) / 2,
            },
          ]}
        >
          <Text style={{ color: '#fff', fontSize: dimension * 0.15 }}>✓</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: '#e5e7eb',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#ffffff',
    fontWeight: '700',
  },
  border: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerBorder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
  verified: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});