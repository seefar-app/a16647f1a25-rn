import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: SkeletonProps) {
  const theme = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1200 }), -1, false);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.7, 0.3]),
  }));

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius,
          backgroundColor: theme.border,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function ProfileCardSkeleton() {
  return (
    <View style={styles.profileCard}>
      <Skeleton height={400} borderRadius={24} />
      <View style={styles.profileInfo}>
        <Skeleton width={150} height={28} style={{ marginBottom: 8 }} />
        <Skeleton width={100} height={18} />
      </View>
    </View>
  );
}

export function MessageSkeleton() {
  return (
    <View style={styles.messageRow}>
      <Skeleton width={56} height={56} borderRadius={28} />
      <View style={styles.messageContent}>
        <Skeleton width={120} height={18} style={{ marginBottom: 6 }} />
        <Skeleton width={200} height={14} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {},
  profileCard: {
    flex: 1,
    padding: 16,
  },
  profileInfo: {
    marginTop: 16,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  messageContent: {
    flex: 1,
  },
});