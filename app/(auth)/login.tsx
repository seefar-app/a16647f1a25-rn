import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { setAuthenticated, setOtpSent, otpSent, setPhoneNumber, setEmail } = useAuthStore();
  
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmailInput] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    setLoading(true);
    setError('');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (loginMethod === 'phone' && phone.length >= 10) {
      setPhoneNumber(phone);
      setOtpSent(true);
    } else if (loginMethod === 'email' && email.includes('@')) {
      setEmail(email);
      setOtpSent(true);
    } else {
      setError(loginMethod === 'phone' ? 'Please enter a valid phone number' : 'Please enter a valid email');
    }
    
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setError('');
    
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (otp === '123456' || otp.length === 6) {
      setAuthenticated(true);
      router.replace('/(auth)/onboarding');
    } else {
      setError('Invalid verification code. Try 123456');
    }
    
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://source.unsplash.com/featured/1200x1800/?love,romantic,sunset' }}
        style={styles.backgroundImage}
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.95)']}
          style={styles.gradient}
        />
      </ImageBackground>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 20 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            entering={FadeInDown.delay(200).duration(600)}
            style={styles.header}
          >
            <View style={styles.logoContainer}>
              <Ionicons name="heart" size={40} color="#f97316" />
            </View>
            <Text style={styles.title}>Welcome to Spark</Text>
            <Text style={styles.subtitle}>
              {otpSent
                ? 'Enter the verification code we sent you'
                : 'Sign in to find your perfect match'}
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(400).duration(600)}
            style={styles.form}
          >
            {!otpSent ? (
              <>
                <View style={styles.methodToggle}>
                  <Pressable
                    style={[
                      styles.methodButton,
                      loginMethod === 'phone' && styles.methodButtonActive,
                    ]}
                    onPress={() => setLoginMethod('phone')}
                  >
                    <Ionicons
                      name="call"
                      size={20}
                      color={loginMethod === 'phone' ? '#f97316' : theme.textMuted}
                    />
                    <Text
                      style={[
                        styles.methodText,
                        { color: loginMethod === 'phone' ? '#f97316' : theme.textMuted },
                      ]}
                    >
                      Phone
                    </Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.methodButton,
                      loginMethod === 'email' && styles.methodButtonActive,
                    ]}
                    onPress={() => setLoginMethod('email')}
                  >
                    <Ionicons
                      name="mail"
                      size={20}
                      color={loginMethod === 'email' ? '#f97316' : theme.textMuted}
                    />
                    <Text
                      style={[
                        styles.methodText,
                        { color: loginMethod === 'email' ? '#f97316' : theme.textMuted },
                      ]}
                    >
                      Email
                    </Text>
                  </Pressable>
                </View>

                {loginMethod === 'phone' ? (
                  <Input
                    label="Phone Number"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    icon="call-outline"
                    error={error && !phone ? error : undefined}
                  />
                ) : (
                  <Input
                    label="Email Address"
                    placeholder="hello@example.com"
                    value={email}
                    onChangeText={setEmailInput}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    icon="mail-outline"
                    error={error && !email ? error : undefined}
                  />
                )}

                <Button
                  title="Continue"
                  onPress={handleSendOtp}
                  loading={loading}
                  gradient
                  fullWidth
                />
              </>
            ) : (
              <>
                <View style={styles.otpInfo}>
                  <Text style={[styles.otpInfoText, { color: theme.textSecondary }]}>
                    Code sent to {loginMethod === 'phone' ? phone : email}
                  </Text>
                  <Pressable onPress={() => setOtpSent(false)}>
                    <Text style={styles.changeText}>Change</Text>
                  </Pressable>
                </View>

                <Input
                  label="Verification Code"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                  icon="keypad-outline"
                  error={error || undefined}
                />

                <Button
                  title="Verify & Continue"
                  onPress={handleVerifyOtp}
                  loading={loading}
                  gradient
                  fullWidth
                />

                <Pressable
                  style={styles.resendButton}
                  onPress={handleSendOtp}
                  disabled={loading}
                >
                  <Text style={styles.resendText}>Resend Code</Text>
                </Pressable>
              </>
            )}

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
              <Text style={[styles.dividerText, { color: theme.textMuted }]}>or</Text>
              <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
            </View>

            <View style={styles.socialButtons}>
              <Pressable
                style={[styles.socialButton, { backgroundColor: theme.backgroundSecondary }]}
              >
                <Ionicons name="logo-google" size={24} color="#DB4437" />
              </Pressable>
              <Pressable
                style={[styles.socialButton, { backgroundColor: theme.backgroundSecondary }]}
              >
                <Ionicons name="logo-apple" size={24} color={theme.text} />
              </Pressable>
              <Pressable
                style={[styles.socialButton, { backgroundColor: theme.backgroundSecondary }]}
              >
                <Ionicons name="logo-facebook" size={24} color="#1877F2" />
              </Pressable>
            </View>

            <View style={styles.footer}>
              <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                Don't have an account?{' '}
              </Text>
              <Pressable onPress={() => router.push('/(auth)/signup')}>
                <Text style={styles.signupText}>Sign Up</Text>
              </Pressable>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#f97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  methodToggle: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  methodButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  methodButtonActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  methodText: {
    fontSize: 15,
    fontWeight: '600',
  },
  otpInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  otpInfoText: {
    fontSize: 14,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f97316',
  },
  resendButton: {
    alignItems: 'center',
    marginTop: 16,
  },
  resendText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f97316',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 15,
  },
  signupText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#f97316',
  },
});