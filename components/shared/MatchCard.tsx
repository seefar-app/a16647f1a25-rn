import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Profile } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { InterestTag } from './InterestTag';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.65;

interface MatchCardProps {
  profile: Profile;
  onPress?: () => void;
}

export function MatchCard({ profile, onPress }: MatchCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={styles.pressable}
      >
        <Image
          source={{ uri: profile.photos[0] || profile.avatar }}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.9)']}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              {profile.verificationStatus !== 'unverified' && (
                <Badge
                  label={profile.verificationStatus === 'fully_verified' ? '✓ Verified' : '✓ Photo Verified'}
                  variant="success"
                  size="sm"
                />
              )}
              {profile.compatibilityScore && profile.compatibilityScore > 85 && (
                <Badge label={`${profile.compatibilityScore}% Match`} variant="gradient" size="sm" />
              )}
            </View>

            <View style={styles.info}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{profile.name}, {profile.age}</Text>
                {profile.verificationStatus === 'fully_verified' && (
                  <Ionicons name="checkmark-circle" size={24} color="#3b82f6" />
                )}
              </View>
              
              {profile.jobTitle && (
                <View style={styles.detailRow}>
                  <Ionicons name="briefcase-outline" size={16} color="rgba(255,255,255,0.8)" />
                  <Text style={styles.detail}>{profile.jobTitle}</Text>
                </View>
              )}
              
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={16} color="rgba(255,255,255,0.8)" />
                <Text style={styles.detail}>
                  {profile.distance ? `${profile.distance} km away` : profile.location.city}
                </Text>
              </View>

              {profile.sharedInterests && profile.sharedInterests.length > 0 && (
                <View style={styles.interests}>
                  {profile.sharedInterests.slice(0, 3).map((interest, index) => (
                    <InterestTag key={index} label={interest} shared size="sm" />
                  ))}
                </View>
              )}
            </View>
          </View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  pressable: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  info: {},
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  detail: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.8)',
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
});