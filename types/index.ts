export interface User {
  id: string;
  name: string;
  phone?: string;
  email: string;
  age: number;
  bio: string;
  location: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  avatar: string;
  photos: string[];
  interests: string[];
  personalityType: string;
  verificationStatus: 'unverified' | 'photo_verified' | 'fully_verified';
  createdAt: Date;
  lastActive: Date;
  jobTitle?: string;
  education?: string;
  height?: number;
  drinking?: 'never' | 'socially' | 'regularly';
  smoking?: 'never' | 'socially' | 'regularly';
  lookingFor: 'relationship' | 'casual' | 'friendship' | 'unsure';
  lifeGoals: string[];
}

export interface Profile extends User {
  compatibilityScore?: number;
  distance?: number;
  sharedInterests?: string[];
  mutualConnections?: number;
}

export interface Match {
  id: string;
  user: Profile;
  status: 'pending' | 'matched' | 'messaging' | 'blocked' | 'unmatched';
  matchScore: number;
  createdAt: Date;
  lastMessageAt?: Date;
  likedAt?: Date;
  superLiked?: boolean;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  timestamp: Date;
  readAt?: Date;
  attachmentType?: 'image' | 'voice' | 'gif';
  attachmentUrl?: string;
}

export interface Conversation {
  match: Match;
  messages: Message[];
  unreadCount: number;
  lastMessage?: Message;
  typing?: boolean;
}

export interface Activity {
  id: string;
  creatorId: string;
  title: string;
  category: string;
  location: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  };
  dateTime: Date;
  attendees: Profile[];
  description: string;
  maxParticipants: number;
  image: string;
}

export interface UserPreference {
  id: string;
  userId: string;
  ageMin: number;
  ageMax: number;
  locationRadiusKm: number;
  interests: string[];
  verificationRequired: boolean;
  showMe: 'men' | 'women' | 'everyone';
}

export interface Verification {
  id: string;
  userId: string;
  type: 'photo' | 'phone' | 'email' | 'background';
  status: 'pending' | 'approved' | 'rejected';
  photoUrl?: string;
  completedAt?: Date;
}

export interface Report {
  id: string;
  reporterId: string;
  reportedUserId: string;
  reason: 'fake_profile' | 'inappropriate' | 'harassment' | 'spam' | 'other';
  description: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  category: 'lifestyle' | 'values' | 'personality' | 'relationship';
}

export interface QuizAnswer {
  questionId: string;
  answer: string;
}

export type InterestCategory = {
  name: string;
  icon: string;
  interests: string[];
};