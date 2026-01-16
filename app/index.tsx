import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  FadeIn,
  FadeInUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const { isAuthenticated, isOnboarded } = useAuthStore();
  const logoScale = useSharedValue(0);
  const logoRotate = useSharedValue(0);
  const heartScale = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withDelay(
      300,
      withSpring(1, { damping: 12, stiffness: 100 })
    );
    logoRotate.value = withDelay(
      300,
      withSequence(
        withTiming(-10, { duration: 100 }),
        withSpring(0, { damping: 8 })
      )
    );
    heartScale.value = withDelay(
      600,
      withSequence(
        withSpring(1.2, { damping: 8 }),
        withSpring(1, { damping: 10 })
      )
    );

    const timeout = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 2500);

    return () => clearTimeout(timeout);
  }, [isAuthenticated, isOnboarded]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://source.unsplash.com/featured/1200x1800/?sunset,romantic,couple' }}
        style={StyleSheet.absoluteFillObject}
        contentFit="cover"
        transition={500}
      />
      <LinearGradient
        colors={['rgba(249,115,22,0.4)', 'rgba(239,68,68,0.6)', 'rgba(236,72,153,0.8)']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View style={styles.content}>
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <LinearGradient
            colors={['#ffffff', '#fef3c7']}
            style={styles.logoBackground}
          >
            <Animated.View style={heartAnimatedStyle}>
              <Ionicons name="heart" size={60} color="#f97316" />
            </Animated.View>
          </LinearGradient>
        </Animated.View>

        <Animated.Text
          entering={FadeInUp.delay(800).duration(600)}
          style={styles.title}
        >
          Spark
        </Animated.Text>

        <Animated.Text
          entering={FadeInUp.delay(1000).duration(600)}
          style={styles.subtitle}
        >
          Find Your Perfect Match
        </Animated.Text>

        <Animated.View
          entering={FadeIn.delay(1400).duration(800)}
          style={styles.taglineContainer}
        >
          <Text style={styles.tagline}>
            Connect through shared passions
          </Text>
        </Animated.View>
      </View>

      <Animated.View
        entering={FadeIn.delay(1600).duration(600)}
        style={styles.footer}
      >
        <View style={styles.dotsContainer}>
          {[0, 1, 2].map((i) => (
            <Animated.View
              key={i}
              entering={FadeIn.delay(1800 + i * 200)}
              style={[
                styles.dot,
                { opacity: i === 1 ? 1 : 0.4 },
              ]}
            />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f97316',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBackground: {
    width: 120,
    height: 120,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  title: {
    fontSize: 56,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.95)',
    marginBottom: 24,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  taglineContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  tagline: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
  footer: {
    paddingBottom: 60,
    alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
});