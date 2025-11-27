export interface User {
  id: number;
  name: string | null;
  email: string;
  created_at: string;
}

export interface Habit {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  category: string | null;
  frequency: Frequency | null;
  status: 'active' | 'paused' | 'completed';
  start_date: string;
  created_at: string;
}

export interface Frequency {
  type: 'daily' | 'weekly' | 'custom';
  days?: number[]; // 0-6 for weekly (0 = Sunday)
}

export interface HabitTracking {
  id: number;
  habit_id: number;
  date: string;
  completed: boolean;
  created_at: string;
}

export interface HabitFormData {
  title: string;
  description?: string;
  category?: string;
  frequency?: Frequency;
  start_date: string;
  status?: 'active' | 'paused' | 'completed';
}

export interface DashboardOverview {
  habits: HabitStat[];
  bestDays: BestDay[];
}

export interface HabitStat {
  habit_id: number;
  title: string;
  category: string | null;
  total_records: number;
  completed_count: number;
  completion_percent: number;
}

export interface BestDay {
  dow: number; // Day of week (0-6)
  completed_count: number;
  total: number;
}

export interface StreakData {
  longestStreak: number;
  currentStreak: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}


