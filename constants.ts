
import { User, ShopItem, Book, ReadingPlan } from './types';

export const DUMMY_USERS: User[] = [
  {
    id: 'user_1',
    name: 'Alex',
    level: 12,
    exp: 450,
    expToNextLevel: 1200,
    rankPoints: 12580,
    mileage: 340,
    currentStreak: 7,
    lastReadDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // yesterday
    school: 'React University',
    department: 'Computer Science',
    titles: ['Bookworm', 'Novice Reader'],
    profileItems: [],
    totalReadingTime: 120 * 3600, // 120 hours
    completedPlans: 45,
  },
  {
    id: 'user_2',
    name: 'Bella',
    level: 15,
    exp: 200,
    expToNextLevel: 1800,
    rankPoints: 18900,
    mileage: 500,
    currentStreak: 3,
    lastReadDate: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], // 2 days ago
    school: 'React University',
    department: 'Computer Science',
    titles: ['Page Turner'],
    profileItems: [],
    totalReadingTime: 150 * 3600,
    completedPlans: 60,
  },
  {
    id: 'user_3',
    name: 'Chris',
    level: 8,
    exp: 800,
    expToNextLevel: 900,
    rankPoints: 8100,
    mileage: 150,
    currentStreak: 12,
    lastReadDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    school: 'React University',
    department: 'Literature',
    titles: ['Consistent Reader'],
    profileItems: [],
    totalReadingTime: 80 * 3600,
    completedPlans: 30,
  },
    {
    id: 'user_4',
    name: 'Diana',
    level: 20,
    exp: 1500,
    expToNextLevel: 3000,
    rankPoints: 25500,
    mileage: 1200,
    currentStreak: 30,
    lastReadDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    school: 'State University',
    department: 'Physics',
    titles: ['Library Master', 'Streak King'],
    profileItems: [],
    totalReadingTime: 250 * 3600,
    completedPlans: 100,
  },
];

export const DUMMY_SHOP_ITEMS: ShopItem[] = [
  {
    id: 'item_1',
    name: 'Sage Title',
    type: 'title',
    price: 1000,
    description: 'A title for the wise reader.',
    isLimited: false,
    icon: '🎓',
  },
  {
    id: 'item_2',
    name: 'Cosmic Profile BG',
    type: 'profile_cosmetic',
    price: 500,
    description: 'A background that shows your love for the stars.',
    isLimited: false,
    icon: '🌌',
  },
  {
    id: 'item_3',
    name: 'Season 1 Champion',
    type: 'title',
    price: 99999,
    description: 'Awarded to the top 10% of players in Regular Season 1.',
    isLimited: true,
    icon: '🏆',
  },
  {
      id: 'item_4',
      name: 'Study Room Pass',
      type: 'profile_cosmetic',
      price: 250,
      description: 'Priority reservation for university study rooms.',
      isLimited: false,
      icon: '🚪',
  },
  {
      id: 'item_5',
      name: 'Coffee Coupon',
      type: 'profile_cosmetic',
      price: 150,
      description: '10% off at affiliated campus cafes.',
      isLimited: false,
      icon: '☕',
  }
];

export const STREAK_VISUALS = [
    { min: 0, max: 0, image: '🌱', label: 'Let\'s start reading!', color: 'text-gray-400' },
    { min: 1, max: 5, image: '🌱', label: 'A new seed is planted!', color: 'text-green-400' },
    { min: 6, max: 10, image: '🌸', label: 'The flower is blooming!', color: 'text-pink-400' },
    { min: 11, max: 15, image: '🍎', label: 'Bearing delicious fruit!', color: 'text-red-400' },
    { min: 16, max: Infinity, image: '🌳', label: 'A mighty tree of knowledge!', color: 'text-yellow-500' },
];

export const DUMMY_BOOKS: Book[] = [
    { 
        id: 'book_1', 
        title: 'Sapiens: A Brief History of Humankind', 
        author: 'Yuval Noah Harari', 
        difficulty: 4, 
        coverImage: 'https://picsum.photos/seed/sapiens/200/300',
        content: `About 70,000 years ago, organisms belonging to the species Homo sapiens started to form even more elaborate structures called cultures. The subsequent development of these human cultures is called history.
Three important revolutions shaped the course of history: the Cognitive Revolution kick-started history about 70,000 years ago. The Agricultural Revolution sped it up about 12,000 years ago. The Scientific Revolution, which got under way only...`
    }
];

// FIX: Add DUMMY_PLANS export to resolve import error in Dashboard.tsx.
export const DUMMY_PLANS: ReadingPlan[] = [
    {
        id: 'plan_1',
        book: DUMMY_BOOKS[0],
        goalType: 'time',
        goalValue: 30,
        isRecurring: true,
    }
];
