import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';

export default function PhotoVerificationScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { setPhotoVerified } = useAuthStore();
  
  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTakeSelfie = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required for photo verification');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelfieImage(result.assets[0].uri);
    }
  };

  const handlePickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Photo library permission is required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelfieImage(result.assets[0].uri);
    }
  };

  const handleVerify = async () => {
    setLoading(true);
    
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setPhotoVerified(true);
    router.replace('/(tabs)');
    
    setLoading(false);
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={['#f97316', '#ef4444', '#ec4899']}
        style={[styles.headerGradient, { paddingTop: insets.top }]}
      >
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </Pressable>
          <Text style={styles.headerTitle}>Photo Verification</Text>
          <Pressable onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Text style={[styles.title, { color: theme.text }]}>
            Verify Your Profile
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Help us keep Spark safe by verifying your identity. Take a selfie to get a verified badge!
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(400).duration(400)}
          style={styles.photoContainer}
        >
          {selfieImage ? (
            <View style={styles.previewContainer}>
              <Image
                source={{ uri: selfieImage }}
                style={styles.previewImage}
                contentFit="cover"
              />
              <Pressable
                style={styles.retakeButton}
                onPress={() => setSelfieImage(null)}
              >
                <Ionicons name="refresh" size={20} color="#ffffff" />
                <Text style={styles.retakeText}>Retake</Text>
              </Pressable>
            </View>
          ) : (
            <Card style={styles.uploadCard}>
              <View style={styles.uploadContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name="camera" size={48} color="#f97316" />
                </View>
                <Text style={[styles.uploadTitle, { color: theme.text }]}>
                  Take a selfie
                </Text>
                <Text style={[styles.uploadSubtitle, { color: theme.textSecondary }]}>
                  Make sure your face is clearly visible
                </Text>
                
                <View style={styles.buttonGroup}>
                  <Button
                    title="Take Selfie"
                    onPress={handleTakeSelfie}
                    gradient
                    icon={<Ionicons name="camera" size={20} color="#ffffff" />}
                  />
                  <Pressable
                    style={[styles.galleryButton, { borderColor: theme.border }]}
                    onPress={handlePickFromGallery}
                  >
                    <Ionicons name="images" size={20} color="#f97316" />
                    <Text style={styles.galleryText}>Choose from Gallery</Text>
                  </Pressable>
                </View>
              </View>
            </Card>
          )}
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(600).duration(400)}
          style={styles.benefits}
        >
          <Text style={[styles.benefitsTitle, { color: theme.text }]}>
            Why Verify?
          </Text>
          
          {[
            { icon: 'shield-checkmark', text: 'Get a verified badge on your profile' },
            { icon: 'heart', text: 'Increase your match rate by 40%' },
            { icon: 'people', text: 'Build trust with potential matches' },
          ].map((item, index) => (
            <View key={index} style={styles.benefitItem}>
              <View style={[styles.benefitIcon, { backgroundColor: '#fff7ed' }]}>
                <Ionicons name={item.icon as any} size={20} color="#f97316" />
              </View>
              <Text style={[styles.benefitText, { color: theme.textSecondary }]}>
                {item.text}
              </Text>
            </View>
          ))}
        </Animated.View>
      </View>

      {selfieImage && (
        <Animated.View
          entering={FadeInUp.duration(300)}
          style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}
        >
          <Button
            title="Verify Photo"
            onPress={handleVerify}
            loading={loading}
            gradient
            fullWidth
          />
        </Animated.View>
      )}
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
  skipText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 32,
  },
  photoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  previewContainer: {
    alignItems: 'center',
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#f97316',
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: -24,
  },
  retakeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  uploadCard: {
    width: '100%',
    padding: 32,
    alignItems: 'center',
  },
  uploadContent: {
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff7ed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  uploadSubtitle: {
    fontSize: 14,
    marginBottom: 24,
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  galleryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 2,
  },
  galleryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f97316',
  },
  benefits: {},
  benefitsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    flex: 1,
    fontSize: 14,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
});