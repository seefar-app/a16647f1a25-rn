import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'away' | 'busy';
  size?: number;
  pulse?: boolean;
}

const statusColors = {
  online: '#10b981',
  offline: '#9ca3af',
  away: '#f59e0b',
  busy: '#ef4444',
};

export function StatusIndicator({
  status,
  size = 12,
  pulse = true,
}: StatusIndicatorProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (pulse && status === 'online') {
      scale.value = withRepeat(
        withTiming(1.5, { duration: 1000 }),
        -1,
        true
      );
      opacity.value = withRepeat(
        withTiming(0, { duration: 1000 }),
        -1,
        true
      );
    }
  }, [pulse, status]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {pulse && status === 'online' && (
        <Animated.View
          style={[
            styles.pulse,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: statusColors[status],
            },
            pulseStyle,
          ]}
        />
      )}
      <View
        style={[
          styles.dot,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: statusColors[status],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulse: {
    position: 'absolute',
  },
  dot: {},
});