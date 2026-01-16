import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import {
  GestureDetector,
  Gesture,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import BottomSheet, { BottomSheetView, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { MatchCard } from '@/components/shared/MatchCard';
import { SwipeActions } from '@/components/shared/SwipeActions';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { InterestTag } from '@/components/shared/InterestTag';
import { ProfileCardSkeleton } from '@/components/ui/Skeleton';
import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/hooks/useLocation';
import { useStore } from '@/store/useStore';
import { Profile } from '@/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

export default function DiscoverScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { location } = useLocation();
  const { profiles, currentProfileIndex, likeProfile, passProfile, activities } = useStore();
  
  const [viewMode, setViewMode] = useState<'cards' | 'map'>('cards');
  const [showFilters, setShowFilters] = useState(false);
  const bottomSheetRef = useRef<BottomSheet>(null);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const cardOpacity = useSharedValue(1);

  const currentProfile = profiles[currentProfileIndex];
  const nextProfile = profiles[currentProfileIndex + 1];

  const resetCard = useCallback(() => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
    rotation.value = withSpring(0);
    cardOpacity.value = 1;
  }, []);

  const swipeLeft = useCallback(() => {
    translateX.value = withTiming(-SCREEN_WIDTH * 1.5, { duration: 300 });
    rotation.value = withTiming(-30, { duration: 300 });
    setTimeout(() => {
      passProfile(currentProfile?.id || '');
      resetCard();
    }, 300);
  }, [currentProfile, passProfile, resetCard]);

  const swipeRight = useCallback((superLike = false) => {
    translateX.value = withTiming(SCREEN_WIDTH * 1.5, { duration: 300 });
    rotation.value = withTiming(30, { duration: 300 });
    setTimeout(() => {
      likeProfile(currentProfile?.id || '', superLike);
      resetCard();
    }, 300);
  }, [currentProfile, likeProfile, resetCard]);

  const swipeUp = useCallback(() => {
    translateY.value = withTiming(-SCREEN_HEIGHT, { duration: 300 });
    setTimeout(() => {
      likeProfile(currentProfile?.id || '', true);
      resetCard();
    }, 300);
  }, [currentProfile, likeProfile, resetCard]);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      rotation.value = event.translationX / 20;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        runOnJS(swipeRight)(false);
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        runOnJS(swipeLeft)();
      } else if (event.translationY < -SWIPE_THRESHOLD) {
        runOnJS(swipeUp)();
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        rotation.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotation.value}deg` },
    ],
    opacity: cardOpacity.value,
  }));

  const likeStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, translateX.value / 100),
  }));

  const nopeStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, -translateX.value / 100),
  }));

  const superLikeStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, -translateY.value / 100),
  }));

  const handleViewProfile = () => {
    if (currentProfile) {
      router.push(`/profile/${currentProfile.id}`);
    }
  };

  if (!currentProfile) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={[styles.emptyState, { paddingTop: insets.top }]}>
          <View style={styles.emptyIcon}>
            <Ionicons name="heart-dislike" size={64} color={theme.textMuted} />
          </View>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            No more profiles
          </Text>
          <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
            Check back later for new matches or expand your preferences
          </Text>
          <Button
            title="Adjust Preferences"
            onPress={() => {}}
            variant="outline"
          />
        </View>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* Header */}
        <LinearGradient
          colors={viewMode === 'cards' ? ['#f97316', '#ef4444'] : [theme.background, theme.background]}
          style={[styles.header, { paddingTop: insets.top + 8 }]}
        >
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <Ionicons name="heart" size={24} color={viewMode === 'cards' ? '#ffffff' : '#f97316'} />
              <Text style={[styles.logoText, { color: viewMode === 'cards' ? '#ffffff' : '#f97316' }]}>
                Spark
              </Text>
            </View>
            
            <View style={styles.headerActions}>
              <Pressable
                style={[
                  styles.viewToggle,
                  { backgroundColor: viewMode === 'cards' ? 'rgba(255,255,255,0.2)' : theme.backgroundSecondary },
                ]}
                onPress={() => setViewMode(viewMode === 'cards' ? 'map' : 'cards')}
              >
                <Ionicons
                  name={viewMode === 'cards' ? 'map' : 'layers'}
                  size={20}
                  color={viewMode === 'cards' ? '#ffffff' : theme.text}
                />
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  { backgroundColor: viewMode === 'cards' ? 'rgba(255,255,255,0.2)' : theme.backgroundSecondary },
                ]}
                onPress={() => bottomSheetRef.current?.expand()}
              >
                <Ionicons
                  name="options"
                  size={20}
                  color={viewMode === 'cards' ? '#ffffff' : theme.text}
                />
              </Pressable>
            </View>
          </View>
        </LinearGradient>

        {viewMode === 'cards' ? (
          /* Card View */
          <View style={styles.cardsContainer}>
            {/* Next Card (behind) */}
            {nextProfile && (
              <View style={styles.nextCard}>
                <MatchCard profile={nextProfile} />
              </View>
            )}

            {/* Current Card */}
            <GestureDetector gesture={panGesture}>
              <Animated.View style={[styles.currentCard, cardStyle]}>
                {/* LIKE indicator */}
                <Animated.View style={[styles.likeIndicator, likeStyle]}>
                  <Text style={styles.indicatorText}>LIKE</Text>
                </Animated.View>
                
                {/* NOPE indicator */}
                <Animated.View style={[styles.nopeIndicator, nopeStyle]}>
                  <Text style={[styles.indicatorText, { color: '#ef4444' }]}>NOPE</Text>
                </Animated.View>

                {/* SUPER LIKE indicator */}
                <Animated.View style={[styles.superLikeIndicator, superLikeStyle]}>
                  <Text style={[styles.indicatorText, { color: '#3b82f6' }]}>SUPER LIKE</Text>
                </Animated.View>

                <MatchCard profile={currentProfile} onPress={handleViewProfile} />
              </Animated.View>
            </GestureDetector>

            {/* Swipe Actions */}
            <View style={styles.actionsContainer}>
              <SwipeActions
                onPass={swipeLeft}
                onLike={() => swipeRight(false)}
                onSuperLike={() => swipeRight(true)}
              />
            </View>
          </View>
        ) : (
          /* Map View */
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              provider={PROVIDER_GOOGLE}
              initialRegion={{
                latitude: location?.latitude || 37.7749,
                longitude: location?.longitude || -122.4194,
                latitudeDelta: 0.1,
                longitudeDelta: 0.1,
              }}
              showsUserLocation
              showsMyLocationButton
            >
              {profiles.map((profile) => (
                <Marker
                  key={profile.id}
                  coordinate={{
                    latitude: profile.location.lat,
                    longitude: profile.location.lng,
                  }}
                  onPress={() => router.push(`/profile/${profile.id}`)}
                >
                  <View style={styles.markerContainer}>
                    <Image
                      source={{ uri: profile.avatar }}
                      style={styles.markerImage}
                      contentFit="cover"
                    />
                  </View>
                </Marker>
              ))}
            </MapView>

            {/* Activities Carousel */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.activitiesCarousel}
              contentContainerStyle={styles.activitiesContent}
            >
              {activities.map((activity, index) => (
                <Animated.View
                  key={activity.id}
                  entering={FadeInDown.delay(100 * index).duration(400)}
                >
                  <Pressable
                    style={[styles.activityCard, { backgroundColor: theme.card }]}
                  >
                    <Image
                      source={{ uri: activity.image }}
                      style={styles.activityImage}
                      contentFit="cover"
                    />
                    <View style={styles.activityInfo}>
                      <Text style={[styles.activityTitle, { color: theme.text }]}>
                        {activity.title}
                      </Text>
                      <View style={styles.activityMeta}>
                        <Ionicons name="people" size={14} color={theme.textSecondary} />
                        <Text style={[styles.activityMetaText, { color: theme.textSecondary }]}>
                          {activity.attendees.length}/{activity.maxParticipants}
                        </Text>
                      </View>
                    </View>
                  </Pressable>
                </Animated.View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Filters Bottom Sheet */}
        <BottomSheet
          ref={bottomSheetRef}
          index={-1}
          snapPoints={['60%']}
          enablePanDownToClose
          backgroundStyle={{ backgroundColor: theme.card }}
          handleIndicatorStyle={{ backgroundColor: theme.border }}
        >
          <BottomSheetScrollView contentContainerStyle={styles.filtersContent}>
            <Text style={[styles.filtersTitle, { color: theme.text }]}>
              Filters
            </Text>
            
            <View style={styles.filterSection}>
              <Text style={[styles.filterLabel, { color: theme.text }]}>
                Age Range
              </Text>
              <Text style={[styles.filterValue, { color: theme.textSecondary }]}>
                18 - 35
              </Text>
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterLabel, { color: theme.text }]}>
                Distance
              </Text>
              <Text style={[styles.filterValue, { color: theme.textSecondary }]}>
                Within 25 km
              </Text>
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterLabel, { color: theme.text }]}>
                Show Me
              </Text>
              <View style={styles.showMeOptions}>
                {['Women', 'Men', 'Everyone'].map((option) => (
                  <Badge
                    key={option}
                    label={option}
                    variant={option === 'Women' ? 'gradient' : 'default'}
                  />
                ))}
              </View>
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterLabel, { color: theme.text }]}>
                Verification
              </Text>
              <View style={styles.verificationOptions}>
                <Badge label="Photo Verified Only" variant="gradient" />
              </View>
            </View>

            <Button
              title="Apply Filters"
              onPress={() => bottomSheetRef.current?.close()}
              gradient
              fullWidth
            />
          </BottomSheetScrollView>
        </BottomSheet>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 16,
    paddingHorizontal: 20,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  viewToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  nextCard: {
    position: 'absolute',
    top: 0,
    transform: [{ scale: 0.95 }],
    opacity: 0.7,
  },
  currentCard: {
    position: 'relative',
  },
  likeIndicator: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 100,
    backgroundColor: 'rgba(16, 185, 129, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    transform: [{ rotate: '-20deg' }],
  },
  nopeIndicator: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 100,
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    transform: [{ rotate: '20deg' }],
  },
  superLikeIndicator: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    zIndex: 100,
    backgroundColor: 'rgba(59, 130, 246, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  indicatorText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#10b981',
  },
  actionsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    borderColor: '#f97316',
    overflow: 'hidden',
  },
  markerImage: {
    width: '100%',
    height: '100%',
  },
  activitiesCarousel: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
  },
  activitiesContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  activityCard: {
    width: 200,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  activityImage: {
    width: '100%',
    height: 100,
  },
  activityInfo: {
    padding: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  activityMetaText: {
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  filtersContent: {
    padding: 24,
  },
  filtersTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  filterSection: {
    marginBottom: 24,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  filterValue: {
    fontSize: 14,
  },
  showMeOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  verificationOptions: {
    flexDirection: 'row',
  },
});