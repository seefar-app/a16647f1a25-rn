const tintColorLight = '#f97316';
const tintColorDark = '#fb923c';

export const Colors = {
  light: {
    text: '#1f2937',
    textSecondary: '#6b7280',
    textMuted: '#9ca3af',
    background: '#ffffff',
    backgroundSecondary: '#f9fafb',
    tint: tintColorLight,
    tabIconDefault: '#9ca3af',
    tabIconSelected: tintColorLight,
    border: '#e5e7eb',
    card: '#ffffff',
    primary: '#f97316',
    primaryLight: '#fed7aa',
    secondary: '#f43f5e',
    secondaryLight: '#ffe4e6',
    accent: '#fbbf24',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    gradient: {
      primary: ['#f97316', '#ef4444', '#ec4899'],
      sunset: ['#f97316', '#f43f5e', '#a855f7'],
      warm: ['#fbbf24', '#f97316', '#ef4444'],
      rose: ['#f43f5e', '#ec4899', '#a855f7'],
    },
  },
  dark: {
    text: '#f9fafb',
    textSecondary: '#d1d5db',
    textMuted: '#9ca3af',
    background: '#0f172a',
    backgroundSecondary: '#1e293b',
    tint: tintColorDark,
    tabIconDefault: '#6b7280',
    tabIconSelected: tintColorDark,
    border: '#334155',
    card: '#1e293b',
    primary: '#fb923c',
    primaryLight: '#7c2d12',
    secondary: '#fb7185',
    secondaryLight: '#9f1239',
    accent: '#fcd34d',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
    info: '#60a5fa',
    gradient: {
      primary: ['#f97316', '#ef4444', '#ec4899'],
      sunset: ['#fb923c', '#f43f5e', '#a855f7'],
      warm: ['#fcd34d', '#fb923c', '#f87171'],
      rose: ['#fb7185', '#f472b6', '#c084fc'],
    },
  },
};

export const INTERESTS_CATEGORIES: { name: string; icon: string; interests: string[] }[] = [
  {
    name: 'Sports & Fitness',
    icon: 'fitness',
    interests: ['Running', 'Gym', 'Yoga', 'Swimming', 'Cycling', 'Tennis', 'Basketball', 'Soccer', 'Hiking', 'Rock Climbing'],
  },
  {
    name: 'Arts & Culture',
    icon: 'color-palette',
    interests: ['Photography', 'Painting', 'Music', 'Museums', 'Theater', 'Dance', 'Writing', 'Film', 'Poetry', 'Sculpture'],
  },
  {
    name: 'Food & Drinks',
    icon: 'restaurant',
    interests: ['Cooking', 'Wine Tasting', 'Coffee', 'Foodie Adventures', 'Baking', 'Craft Beer', 'Vegetarian', 'BBQ', 'Sushi', 'Cocktails'],
  },
  {
    name: 'Travel & Adventure',
    icon: 'airplane',
    interests: ['Backpacking', 'Beach Trips', 'City Exploring', 'Road Trips', 'Camping', 'Adventure Sports', 'Cultural Travel', 'Luxury Travel'],
  },
  {
    name: 'Entertainment',
    icon: 'game-controller',
    interests: ['Gaming', 'Movies', 'TV Series', 'Concerts', 'Stand-up Comedy', 'Board Games', 'Anime', 'Podcasts', 'Reading', 'Karaoke'],
  },
  {
    name: 'Lifestyle',
    icon: 'heart',
    interests: ['Meditation', 'Volunteering', 'Pets', 'Gardening', 'DIY Projects', 'Fashion', 'Sustainability', 'Wellness', 'Spirituality'],
  },
];

export const PERSONALITY_TYPES = [
  'The Adventurer',
  'The Creative',
  'The Intellectual',
  'The Social Butterfly',
  'The Romantic',
  'The Free Spirit',
  'The Ambitious Go-Getter',
  'The Homebody',
];

export const LIFE_GOALS = [
  'Start a family',
  'Travel the world',
  'Build a career',
  'Find true love',
  'Make a difference',
  'Live spontaneously',
  'Achieve financial freedom',
  'Create something meaningful',
  'Stay healthy & fit',
  'Learn new skills',
];