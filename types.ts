
export interface User {
  id: string;
  name: string;
  level: number;
  exp: number;
  expToNextLevel: number;
  rankPoints: number;
  mileage: number;
  currentStreak: number;
  lastReadDate: string | null;
  school: string;
  department: string;
  titles: string[];
  profileItems: string[];
  totalReadingTime: number; // in seconds
  completedPlans: number;
}

export interface Book {
  id:string;
  title: string;
  author: string;
  coverImage?: string;
  difficulty: number; // 1 to 5
  content?: string;
}

export interface ReadingPlan {
  id: string;
  book: Book;
  goalType: 'time' | 'pages';
  goalValue: number;
  isRecurring: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  type: 'title' | 'profile_cosmetic';
  price: number;
  description: string;
  isLimited: boolean;
  icon: string;
}

export interface Quiz {
    question: string;
    options: string[];
    correctAnswer: string;
}

export type View = 'dashboard' | 'planner' | 'ranking' | 'shop' | 'profile' | 'reading' | 'quiz' | 'inventory';