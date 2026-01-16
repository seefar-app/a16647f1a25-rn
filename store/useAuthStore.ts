import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  isPhotoVerified: boolean;
  authToken: string | null;
  phoneNumber: string | null;
  email: string | null;
  otpSent: boolean;
  
  // Actions
  setAuthenticated: (value: boolean) => void;
  setOnboarded: (value: boolean) => void;
  setPhotoVerified: (value: boolean) => void;
  setAuthToken: (token: string | null) => void;
  setPhoneNumber: (phone: string | null) => void;
  setEmail: (email: string | null) => void;
  setOtpSent: (value: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isOnboarded: false,
  isPhotoVerified: false,
  authToken: null,
  phoneNumber: null,
  email: null,
  otpSent: false,
  
  setAuthenticated: (value) => set({ isAuthenticated: value }),
  setOnboarded: (value) => set({ isOnboarded: value }),
  setPhotoVerified: (value) => set({ isPhotoVerified: value }),
  setAuthToken: (token) => set({ authToken: token }),
  setPhoneNumber: (phone) => set({ phoneNumber: phone }),
  setEmail: (email) => set({ email: email }),
  setOtpSent: (value) => set({ otpSent: value }),
  logout: () => set({
    isAuthenticated: false,
    isOnboarded: false,
    isPhotoVerified: false,
    authToken: null,
    phoneNumber: null,
    email: null,
    otpSent: false,
  }),
}));