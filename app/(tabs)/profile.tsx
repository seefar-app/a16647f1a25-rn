import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InterestTag } from '@/components/shared/InterestTag';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { selectedInterests, matches } = useStore();
  const { logout, isPhotoVerified } = useAuthStore();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  // Mock user data
  const user = {
    name: 'Alex Johnson',
    age: 28,
    bio: 'Adventure seeker, coffee lover, and tech enthusiast. Looking for someone to share laughs and explore the world with! 🌍✨',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?man,portrait',
      'https://source.unsplash.com/featured/800x1000/?adventure,hiking',
      'https://source.unsplash.com/featured/800x1000/?coffee,cafe',
    ],
    jobTitle: 'Product Designer',
    education: 'Stanford University',
    location: 'San Francisco, CA',
    verificationStatus: isPhotoVerified ? 'photo_verified' : 'unverified',
  };

  const stats = [
    { label: 'Matches', value: matches.length, icon: 'heart' },
    { label: 'Likes', value: 47, icon: 'flame' },
    { label: 'Super Likes', value: 5, icon: 'star' },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const MenuItem = ({
    icon,
    label,
    value,
    onPress,
    showArrow = true,
    toggle,
    toggleValue,
    onToggle,
    danger,
  }: {
    icon: string;
    label: string;
    value?: string;
    onPress?: () => void;
    showArrow?: boolean;
    toggle?: boolean;
    toggleValue?: boolean;
    onToggle?: (value: boolean) => void;
    danger?: boolean;
  }) => (
    <Pressable
      style={[styles.menuItem, { backgroundColor: theme.card }]}
      onPress={onPress}
      disabled={toggle}
    >
      <View style={[styles.menuIcon, { backgroundColor: danger ? '#fee2e2' : '#fff7ed' }]}>
        <Ionicons
          name={icon as any}
          size={20}
          color={danger ? '#ef4444' : '#f97316'}
        />
      </View>
      <View style={styles.menuContent}>
        <Text style={[styles.menuLabel, { color: danger ? '#ef4444' : theme.text }]}>
          {label}
        </Text>
        {value && (
          <Text style={[styles.menuValue, { color: theme.textSecondary }]}>
            {value}
          </Text>
        )}
      </View>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: theme.border, true: '#fed7aa' }}
          thumbColor={toggleValue ? '#f97316' : '#f4f4f5'}
        />
      ) : showArrow ? (
        <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
      ) : null}
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={['#f97316', '#ef4444', '#ec4899']}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.headerContent}>
            <Pressable style={styles.editButton}>
              <Ionicons name="create-outline" size={24} color="#ffffff" />
            </Pressable>
            <Pressable style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={24} color="#ffffff" />
            </Pressable>
          </View>

          <Animated.View
            entering={FadeInUp.delay(200).duration(400)}
            style={styles.profileHeader}
          >
            <Avatar
              source={user.avatar}
              name={user.name}
              size="xl"
              showBorder
              verified={isPhotoVerified}
            />
            <View style={styles.nameContainer}>
              <Text style={styles.name}>{user.name}, {user.age}</Text>
              {isPhotoVerified && (
                <Badge label="✓ Verified" variant="success" size="sm" />
              )}
            </View>
            <Text style={styles.job}>{user.jobTitle} • {user.location}</Text>
          </Animated.View>
        </LinearGradient>

        {/* Stats */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.statsContainer}
        >
          <Card style={styles.statsCard}>
            {stats.map((stat, index) => (
              <View
                key={stat.label}
                style={[
                  styles.statItem,
                  index < stats.length - 1 && {
                    borderRightWidth: 1,
                    borderRightColor: theme.border,
                  },
                ]}
              >
                <Ionicons name={stat.icon as any} size={24} color="#f97316" />
                <Text style={[styles.statValue, { color: theme.text }]}>
                  {stat.value}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </Card>
        </Animated.View>

        {/* Bio */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(400)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>About Me</Text>
          <Card style={styles.bioCard}>
            <Text style={[styles.bioText, { color: theme.textSecondary }]}>
              {user.bio}
            </Text>
          </Card>
        </Animated.View>

        {/* Interests */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(400)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Interests</Text>
          <View style={styles.interestsGrid}>
            {selectedInterests.slice(0, 6).map((interest) => (
              <InterestTag key={interest} label={interest} selected />
            ))}
            {selectedInterests.length > 6 && (
              <Badge
                label={`+${selectedInterests.length - 6} more`}
                variant="default"
              />
            )}
          </View>
        </Animated.View>

        {/* Photos */}
        <Animated.View
          entering={FadeInDown.delay(600).duration(400)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Photos</Text>
            <Pressable>
              <Text style={styles.editText}>Edit</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photosScroll}
          >
            {user.photos.map((photo, index) => (
              <Image
                key={index}
                source={{ uri: photo }}
                style={styles.photo}
                contentFit="cover"
              />
            ))}
            <Pressable style={[styles.addPhotoButton, { borderColor: theme.border }]}>
              <Ionicons name="add" size={32} color="#f97316" />
            </Pressable>
          </ScrollView>
        </Animated.View>

        {/* Settings */}
        <Animated.View
          entering={FadeInDown.delay(700).duration(400)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Settings</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="notifications"
              label="Push Notifications"
              toggle
              toggleValue={notificationsEnabled}
              onToggle={setNotificationsEnabled}
            />
            <MenuItem
              icon="location"
              label="Location Services"
              toggle
              toggleValue={locationEnabled}
              onToggle={setLocationEnabled}
            />
            <MenuItem
              icon="shield-checkmark"
              label="Verification"
              value={isPhotoVerified ? 'Photo Verified' : 'Not Verified'}
              onPress={() => router.push('/(auth)/photo-verification')}
            />
            <MenuItem
              icon="lock-closed"
              label="Privacy"
              onPress={() => {}}
            />
            <MenuItem
              icon="help-circle"
              label="Help & Support"
              onPress={() => {}}
            />
          </View>
        </Animated.View>

        {/* Logout */}
        <Animated.View
          entering={FadeInDown.delay(800).duration(400)}
          style={[styles.section, { marginBottom: insets.bottom + 32 }]}
        >
          <MenuItem
            icon="log-out"
            label="Log Out"
            onPress={handleLogout}
            showArrow={false}
            danger
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 60,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  editButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileHeader: {
    alignItems: 'center',
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    marginBottom: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
  },
  job: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
  },
  statsContainer: {
    marginTop: -40,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statsCard: {
    flexDirection: 'row',
    padding: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 13,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  editText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f97316',
  },
  bioCard: {
    padding: 16,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 24,
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  photosScroll: {
    gap: 12,
  },
  photo: {
    width: 120,
    height: 160,
    borderRadius: 16,
  },
  addPhotoButton: {
    width: 120,
    height: 160,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuGroup: {
    gap: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  menuValue: {
    fontSize: 13,
    marginTop: 2,
  },
});