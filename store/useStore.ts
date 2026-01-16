import { create } from 'zustand';
import { User, Profile, Match, Message, Conversation, Activity, UserPreference, QuizAnswer } from '@/types';

interface AppState {
  user: User | null;
  profiles: Profile[];
  currentProfileIndex: number;
  matches: Match[];
  conversations: Conversation[];
  activities: Activity[];
  preferences: UserPreference | null;
  selectedInterests: string[];
  quizAnswers: QuizAnswer[];
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setProfiles: (profiles: Profile[]) => void;
  likeProfile: (profileId: string, superLike?: boolean) => void;
  passProfile: (profileId: string) => void;
  nextProfile: () => void;
  addMatch: (match: Match) => void;
  sendMessage: (matchId: string, text: string) => void;
  markMessageRead: (matchId: string, messageId: string) => void;
  blockUser: (userId: string) => void;
  unmatch: (matchId: string) => void;
  updatePreferences: (preferences: Partial<UserPreference>) => void;
  setSelectedInterests: (interests: string[]) => void;
  addQuizAnswer: (answer: QuizAnswer) => void;
  setLoading: (loading: boolean) => void;
}

// Mock data for profiles
const mockProfiles: Profile[] = [
  {
    id: '1',
    name: 'Emma',
    email: 'emma@email.com',
    age: 26,
    bio: 'Adventure seeker & coffee enthusiast ☕️ Looking for someone to explore hidden cafés and hiking trails with. Love spontaneous road trips and deep conversations.',
    location: { city: 'San Francisco', country: 'USA', lat: 37.7749, lng: -122.4194 },
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?woman,portrait,smile',
      'https://source.unsplash.com/featured/800x1000/?hiking,adventure',
      'https://source.unsplash.com/featured/800x1000/?coffee,cafe',
      'https://source.unsplash.com/featured/800x1000/?travel,beach',
    ],
    interests: ['Hiking', 'Photography', 'Coffee', 'Travel', 'Yoga'],
    personalityType: 'The Adventurer',
    verificationStatus: 'photo_verified',
    createdAt: new Date('2024-01-15'),
    lastActive: new Date(),
    jobTitle: 'UX Designer',
    education: 'Stanford University',
    height: 168,
    drinking: 'socially',
    smoking: 'never',
    lookingFor: 'relationship',
    lifeGoals: ['Travel the world', 'Find true love', 'Build a career'],
    compatibilityScore: 92,
    distance: 3,
    sharedInterests: ['Hiking', 'Photography', 'Travel'],
  },
  {
    id: '2',
    name: 'Sophia',
    email: 'sophia@email.com',
    age: 28,
    bio: 'Art lover & weekend chef 🎨 Currently obsessed with pottery and making the perfect pasta. Looking for my partner in crime for museum dates and food adventures.',
    location: { city: 'San Francisco', country: 'USA', lat: 37.7849, lng: -122.4094 },
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?woman,artistic',
      'https://source.unsplash.com/featured/800x1000/?pottery,art',
      'https://source.unsplash.com/featured/800x1000/?cooking,kitchen',
      'https://source.unsplash.com/featured/800x1000/?museum,culture',
    ],
    interests: ['Painting', 'Cooking', 'Museums', 'Wine Tasting', 'Reading'],
    personalityType: 'The Creative',
    verificationStatus: 'fully_verified',
    createdAt: new Date('2024-02-01'),
    lastActive: new Date(),
    jobTitle: 'Art Director',
    education: 'RISD',
    height: 165,
    drinking: 'socially',
    smoking: 'never',
    lookingFor: 'relationship',
    lifeGoals: ['Create something meaningful', 'Find true love', 'Travel the world'],
    compatibilityScore: 88,
    distance: 5,
    sharedInterests: ['Cooking', 'Museums'],
  },
  {
    id: '3',
    name: 'Olivia',
    email: 'olivia@email.com',
    age: 25,
    bio: 'Music festival junkie & yoga instructor 🧘‍♀️ Life is too short for bad vibes. Looking for someone who can keep up with my energy and also appreciate a cozy night in.',
    location: { city: 'Oakland', country: 'USA', lat: 37.8044, lng: -122.2712 },
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?woman,yoga',
      'https://source.unsplash.com/featured/800x1000/?music,festival',
      'https://source.unsplash.com/featured/800x1000/?beach,sunset',
      'https://source.unsplash.com/featured/800x1000/?meditation,wellness',
    ],
    interests: ['Yoga', 'Concerts', 'Meditation', 'Beach Trips', 'Dance'],
    personalityType: 'The Free Spirit',
    verificationStatus: 'photo_verified',
    createdAt: new Date('2024-01-20'),
    lastActive: new Date(),
    jobTitle: 'Yoga Instructor',
    education: 'UC Berkeley',
    height: 170,
    drinking: 'socially',
    smoking: 'never',
    lookingFor: 'relationship',
    lifeGoals: ['Stay healthy & fit', 'Live spontaneously', 'Make a difference'],
    compatibilityScore: 85,
    distance: 8,
    sharedInterests: ['Yoga', 'Concerts'],
  },
  {
    id: '4',
    name: 'Isabella',
    email: 'isabella@email.com',
    age: 27,
    bio: 'Tech enthusiast by day, salsa dancer by night 💃 Fluent in 3 languages and always learning more. Looking for intellectual conversations and spontaneous dancing.',
    location: { city: 'San Jose', country: 'USA', lat: 37.3382, lng: -121.8863 },
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?woman,professional',
      'https://source.unsplash.com/featured/800x1000/?dancing,salsa',
      'https://source.unsplash.com/featured/800x1000/?technology,modern',
      'https://source.unsplash.com/featured/800x1000/?city,night',
    ],
    interests: ['Gaming', 'Dance', 'Cultural Travel', 'Podcasts', 'Cocktails'],
    personalityType: 'The Social Butterfly',
    verificationStatus: 'fully_verified',
    createdAt: new Date('2024-02-10'),
    lastActive: new Date(),
    jobTitle: 'Software Engineer',
    education: 'MIT',
    height: 163,
    drinking: 'socially',
    smoking: 'never',
    lookingFor: 'relationship',
    lifeGoals: ['Build a career', 'Find true love', 'Learn new skills'],
    compatibilityScore: 90,
    distance: 15,
    sharedInterests: ['Gaming', 'Podcasts'],
  },
  {
    id: '5',
    name: 'Mia',
    email: 'mia@email.com',
    age: 24,
    bio: 'Bookworm & aspiring writer 📚 You can find me in cozy bookshops or trying out new brunch spots. Looking for someone who appreciates good stories and lazy Sunday mornings.',
    location: { city: 'Berkeley', country: 'USA', lat: 37.8716, lng: -122.2727 },
    avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
    photos: [
      'https://source.unsplash.com/featured/800x1000/?woman,reading',
      'https://source.unsplash.com/featured/800x1000/?books,library',
      'https://source.unsplash.com/featured/800x1000/?brunch,food',
      'https://source.unsplash.com/featured/800x1000/?cozy,home',
    ],
    interests: ['Reading', 'Writing', 'Coffee', 'Baking', 'Cats'],
    personalityType: 'The Intellectual',
    verificationStatus: 'photo_verified',
    createdAt: new Date('2024-01-25'),
    lastActive: new Date(),
    jobTitle: 'Content Writer',
    education: 'UC Berkeley',
    height: 160,
    drinking: 'socially',
    smoking: 'never',
    lookingFor: 'relationship',
    lifeGoals: ['Create something meaningful', 'Find true love', 'Achieve financial freedom'],
    compatibilityScore: 87,
    distance: 10,
    sharedInterests: ['Reading', 'Coffee'],
  },
];

const mockMatches: Match[] = [
  {
    id: 'm1',
    user: mockProfiles[0],
    status: 'messaging',
    matchScore: 92,
    createdAt: new Date('2024-03-01'),
    lastMessageAt: new Date(),
    superLiked: false,
  },
  {
    id: 'm2',
    user: mockProfiles[1],
    status: 'matched',
    matchScore: 88,
    createdAt: new Date('2024-03-05'),
    superLiked: true,
  },
];

const mockMessages: Message[] = [
  {
    id: 'msg1',
    matchId: 'm1',
    senderId: '1',
    text: 'Hey! I noticed we both love hiking. Have you been to the Marin Headlands?',
    timestamp: new Date('2024-03-10T10:00:00'),
    readAt: new Date('2024-03-10T10:05:00'),
  },
  {
    id: 'msg2',
    matchId: 'm1',
    senderId: 'current',
    text: 'Yes! It\'s one of my favorite spots! The views are incredible 🌊',
    timestamp: new Date('2024-03-10T10:10:00'),
    readAt: new Date('2024-03-10T10:12:00'),
  },
  {
    id: 'msg3',
    matchId: 'm1',
    senderId: '1',
    text: 'Would you want to go together sometime? I know a great trail that ends at a hidden beach!',
    timestamp: new Date('2024-03-10T10:15:00'),
  },
];

const mockConversations: Conversation[] = [
  {
    match: mockMatches[0],
    messages: mockMessages,
    unreadCount: 1,
    lastMessage: mockMessages[mockMessages.length - 1],
    typing: false,
  },
];

const mockActivities: Activity[] = [
  {
    id: 'a1',
    creatorId: '1',
    title: 'Sunset Hike at Marin',
    category: 'Sports & Fitness',
    location: {
      name: 'Marin Headlands',
      address: 'Marin Headlands, CA',
      lat: 37.8270,
      lng: -122.4994,
    },
    dateTime: new Date('2024-03-20T17:00:00'),
    attendees: [mockProfiles[0], mockProfiles[2]],
    description: 'Join us for a beautiful sunset hike with amazing views of the Golden Gate Bridge!',
    maxParticipants: 8,
    image: 'https://source.unsplash.com/featured/800x600/?hiking,sunset,golden-gate',
  },
  {
    id: 'a2',
    creatorId: '2',
    title: 'Wine & Paint Night',
    category: 'Arts & Culture',
    location: {
      name: 'Canvas & Cork',
      address: '123 Art Street, SF',
      lat: 37.7849,
      lng: -122.4094,
    },
    dateTime: new Date('2024-03-22T19:00:00'),
    attendees: [mockProfiles[1], mockProfiles[4]],
    description: 'Express your creativity while enjoying some great wine. No experience needed!',
    maxParticipants: 12,
    image: 'https://source.unsplash.com/featured/800x600/?painting,wine,art',
  },
];

export const useStore = create<AppState>((set, get) => ({
  user: null,
  profiles: mockProfiles,
  currentProfileIndex: 0,
  matches: mockMatches,
  conversations: mockConversations,
  activities: mockActivities,
  preferences: null,
  selectedInterests: [],
  quizAnswers: [],
  isLoading: false,

  setUser: (user) => set({ user }),
  
  setProfiles: (profiles) => set({ profiles }),
  
  likeProfile: (profileId, superLike = false) => {
    const { profiles, currentProfileIndex, matches } = get();
    const profile = profiles.find(p => p.id === profileId);
    
    if (profile) {
      // Simulate a match (70% chance for demo)
      const isMatch = Math.random() > 0.3;
      
      if (isMatch) {
        const newMatch: Match = {
          id: `m${Date.now()}`,
          user: profile,
          status: 'matched',
          matchScore: profile.compatibilityScore || 80,
          createdAt: new Date(),
          superLiked: superLike,
        };
        set({ matches: [...matches, newMatch] });
      }
    }
    
    set({ currentProfileIndex: currentProfileIndex + 1 });
  },
  
  passProfile: (profileId) => {
    const { currentProfileIndex } = get();
    set({ currentProfileIndex: currentProfileIndex + 1 });
  },
  
  nextProfile: () => {
    const { currentProfileIndex } = get();
    set({ currentProfileIndex: currentProfileIndex + 1 });
  },
  
  addMatch: (match) => {
    const { matches } = get();
    set({ matches: [...matches, match] });
  },
  
  sendMessage: (matchId, text) => {
    const { conversations, user } = get();
    const newMessage: Message = {
      id: `msg${Date.now()}`,
      matchId,
      senderId: user?.id || 'current',
      text,
      timestamp: new Date(),
    };
    
    const updatedConversations = conversations.map(conv => {
      if (conv.match.id === matchId) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessage: newMessage,
        };
      }
      return conv;
    });
    
    set({ conversations: updatedConversations });
  },
  
  markMessageRead: (matchId, messageId) => {
    const { conversations } = get();
    const updatedConversations = conversations.map(conv => {
      if (conv.match.id === matchId) {
        return {
          ...conv,
          messages: conv.messages.map(msg => 
            msg.id === messageId ? { ...msg, readAt: new Date() } : msg
          ),
          unreadCount: Math.max(0, conv.unreadCount - 1),
        };
      }
      return conv;
    });
    set({ conversations: updatedConversations });
  },
  
  blockUser: (userId) => {
    const { matches, profiles } = get();
    const updatedMatches = matches.map(match => 
      match.user.id === userId ? { ...match, status: 'blocked' as const } : match
    );
    set({ matches: updatedMatches });
  },
  
  unmatch: (matchId) => {
    const { matches } = get();
    set({ matches: matches.filter(m => m.id !== matchId) });
  },
  
  updatePreferences: (preferences) => {
    const { preferences: currentPrefs } = get();
    set({ preferences: { ...currentPrefs, ...preferences } as UserPreference });
  },
  
  setSelectedInterests: (interests) => set({ selectedInterests: interests }),
  
  addQuizAnswer: (answer) => {
    const { quizAnswers } = get();
    set({ quizAnswers: [...quizAnswers.filter(a => a.questionId !== answer.questionId), answer] });
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
}));