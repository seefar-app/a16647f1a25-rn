import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

interface SwipeActionsProps {
  onPass: () => void;
  onLike: () => void;
  onSuperLike: () => void;
  onRewind?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SwipeActions({
  onPass,
  onLike,
  onSuperLike,
  onRewind,
}: SwipeActionsProps) {
  const ActionButton = ({
    icon,
    iconType = 'ionicon',
    color,
    size,
    onPress,
    gradient,
  }: {
    icon: string;
    iconType?: 'ionicon' | 'material';
    color: string;
    size: number;
    onPress: () => void;
    gradient?: string[];
  }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.9);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    const handlePress = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    };

    const IconComponent = iconType === 'material' ? MaterialCommunityIcons : Ionicons;

    if (gradient) {
      return (
        <AnimatedPressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handlePress}
          style={animatedStyle}
        >
          <LinearGradient
            colors={gradient}
            style={[styles.button, { width: size + 32, height: size + 32 }]}
          >
            <IconComponent name={icon as any} size={size} color="#ffffff" />
          </LinearGradient>
        </AnimatedPressable>
      );
    }

    return (
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={[
          styles.button,
          {
            width: size + 32,
            height: size + 32,
            backgroundColor: '#ffffff',
            borderWidth: 2,
            borderColor: color,
          },
          animatedStyle,
        ]}
      >
        <IconComponent name={icon as any} size={size} color={color} />
      </AnimatedPressable>
    );
  };

  return (
    <View style={styles.container}>
      {onRewind && (
        <ActionButton
          icon="refresh"
          color="#f59e0b"
          size={24}
          onPress={onRewind}
        />
      )}
      <ActionButton
        icon="close"
        color="#ef4444"
        size={32}
        onPress={onPass}
      />
      <ActionButton
        icon="star"
        color="#3b82f6"
        size={28}
        onPress={onSuperLike}
      />
      <ActionButton
        icon="heart"
        color="#f97316"
        size={32}
        onPress={onLike}
        gradient={['#f97316', '#ef4444', '#ec4899']}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 20,
  },
  button: {
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
});