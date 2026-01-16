import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { InterestTag } from '@/components/shared/InterestTag';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { INTERESTS_CATEGORIES, PERSONALITY_TYPES, LIFE_GOALS } from '@/constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type OnboardingStep = 'interests' | 'personality' | 'goals' | 'complete';

export default function OnboardingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { selectedInterests, setSelectedInterests, addQuizAnswer } = useStore();
  const { setOnboarded } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('interests');
  const [selectedPersonality, setSelectedPersonality] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const progress = useSharedValue(0.33);

  const handleInterestToggle = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else if (selectedInterests.length < 10) {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handlePersonalitySelect = (type: string) => {
    setSelectedPersonality(type);
    addQuizAnswer({ questionId: 'personality', answer: type });
  };

  const handleGoalToggle = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter(g => g !== goal));
    } else if (selectedGoals.length < 5) {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  const handleNext = () => {
    if (currentStep === 'interests' && selectedInterests.length >= 3) {
      setCurrentStep('personality');
      progress.value = withSpring(0.66);
    } else if (currentStep === 'personality' && selectedPersonality) {
      setCurrentStep('goals');
      progress.value = withSpring(1);
    } else if (currentStep === 'goals' && selectedGoals.length >= 2) {
      setOnboarded(true);
      router.replace('/(auth)/photo-verification');
    }
  };

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const canContinue = () => {
    switch (currentStep) {
      case 'interests':
        return selectedInterests.length >= 3;
      case 'personality':
        return selectedPersonality !== null;
      case 'goals':
        return selectedGoals.length >= 2;
      default:
        return false;
    }
  };

  const renderInterests = () => (
    <Animated.View entering={FadeInUp.delay(200).duration(400)} style={styles.stepContent}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>What are your interests?</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        Select at least 3 interests. This helps us find your perfect match!
      </Text>
      
      <ScrollView showsVerticalScrollIndicator={false} style={styles.categoriesScroll}>
        {INTERESTS_CATEGORIES.map((category, categoryIndex) => (
          <Animated.View
            key={category.name}
            entering={FadeInDown.delay(100 * categoryIndex).duration(400)}
            style={styles.categoryContainer}
          >
            <View style={styles.categoryHeader}>
              <Ionicons name={category.icon as any} size={20} color="#f97316" />
              <Text style={[styles.categoryName, { color: theme.text }]}>
                {category.name}
              </Text>
            </View>
            <View style={styles.interestsGrid}>
              {category.interests.map((interest) => (
                <InterestTag
                  key={interest}
                  label={interest}
                  selected={selectedInterests.includes(interest)}
                  onPress={() => handleInterestToggle(interest)}
                />
              ))}
            </View>
          </Animated.View>
        ))}
      </ScrollView>
      
      <View style={styles.selectedCount}>
        <Text style={[styles.countText, { color: theme.textSecondary }]}>
          {selectedInterests.length}/10 selected
        </Text>
        {selectedInterests.length < 3 && (
          <Text style={[styles.minText, { color: theme.error }]}>
            (minimum 3)
          </Text>
        )}
      </View>
    </Animated.View>
  );

  const renderPersonality = () => (
    <Animated.View entering={FadeInUp.delay(200).duration(400)} style={styles.stepContent}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>What best describes you?</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        Choose the personality type that resonates with you most
      </Text>
      
      <View style={styles.personalityGrid}>
        {PERSONALITY_TYPES.map((type, index) => (
          <Animated.View
            key={type}
            entering={FadeInDown.delay(50 * index).duration(400)}
          >
            <Pressable
              style={[
                styles.personalityCard,
                { backgroundColor: theme.card, borderColor: theme.border },
                selectedPersonality === type && styles.personalityCardSelected,
              ]}
              onPress={() => handlePersonalitySelect(type)}
            >
              {selectedPersonality === type && (
                <LinearGradient
                  colors={['#f97316', '#ef4444']}
                  style={StyleSheet.absoluteFillObject}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
              )}
              <Text
                style={[
                  styles.personalityText,
                  { color: selectedPersonality === type ? '#ffffff' : theme.text },
                ]}
              >
                {type}
              </Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );

  const renderGoals = () => (
    <Animated.View entering={FadeInUp.delay(200).duration(400)} style={styles.stepContent}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>What are your life goals?</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        Select 2-5 goals that matter most to you
      </Text>
      
      <View style={styles.goalsContainer}>
        {LIFE_GOALS.map((goal, index) => (
          <Animated.View
            key={goal}
            entering={FadeInDown.delay(50 * index).duration(400)}
          >
            <InterestTag
              label={goal}
              selected={selectedGoals.includes(goal)}
              onPress={() => handleGoalToggle(goal)}
            />
          </Animated.View>
        ))}
      </View>
      
      <View style={styles.selectedCount}>
        <Text style={[styles.countText, { color: theme.textSecondary }]}>
          {selectedGoals.length}/5 selected
        </Text>
        {selectedGoals.length < 2 && (
          <Text style={[styles.minText, { color: theme.error }]}>
            (minimum 2)
          </Text>
        )}
      </View>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={['#f97316', '#ef4444', '#ec4899']}
        style={[styles.headerGradient, { paddingTop: insets.top }]}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => {
              if (currentStep === 'interests') {
                router.back();
              } else if (currentStep === 'personality') {
                setCurrentStep('interests');
                progress.value = withSpring(0.33);
              } else if (currentStep === 'goals') {
                setCurrentStep('personality');
                progress.value = withSpring(0.66);
              }
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </Pressable>
          <Text style={styles.headerTitle}>
            {currentStep === 'interests' && 'Your Interests'}
            {currentStep === 'personality' && 'Personality'}
            {currentStep === 'goals' && 'Life Goals'}
          </Text>
          <View style={{ width: 44 }} />
        </View>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressTrack, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
            <Animated.View style={[styles.progressFill, animatedProgressStyle]} />
          </View>
          <Text style={styles.progressText}>
            Step {currentStep === 'interests' ? '1' : currentStep === 'personality' ? '2' : '3'} of 3
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {currentStep === 'interests' && renderInterests()}
        {currentStep === 'personality' && renderPersonality()}
        {currentStep === 'goals' && renderGoals()}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Button
          title="Continue"
          onPress={handleNext}
          disabled={!canContinue()}
          gradient
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  progressContainer: {
    paddingHorizontal: 24,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  stepContent: {
    flex: 1,
    padding: 24,
  },
  stepTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  categoriesScroll: {
    flex: 1,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  selectedCount: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  countText: {
    fontSize: 14,
    fontWeight: '500',
  },
  minText: {
    fontSize: 14,
  },
  personalityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    marginTop: 16,
  },
  personalityCard: {
    width: (SCREEN_WIDTH - 72) / 2,
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    overflow: 'hidden',
  },
  personalityCardSelected: {
    borderColor: 'transparent',
  },
  personalityText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  goalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
});