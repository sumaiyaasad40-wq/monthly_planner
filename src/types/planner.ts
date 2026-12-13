export type TabId =
  | 'daily'
  | 'hobbies'
  | 'habits'
  | 'calendar'
  | 'exercise'
  | 'business'
  | 'mood'
  | 'budget'
  | 'water'
  | 'study';

export type StickerId =
  | 'cat'
  | 'strawberry_milk'
  | 'tulip'
  | 'matcha'
  | 'sun'
  | 'moon'
  | 'palette'
  | 'journal'
  | 'robot'
  | 'code'
  | 'sneaker'
  | 'heart';

export type TimeBlock = 'Morning Ritual' | 'Focus Block' | 'Evening Wind-down';
export type TaskCategory = 'Creative' | 'Wellness' | 'Focus' | 'Errands';

export interface DailyTask {
  id: string;
  title: string;
  block: TimeBlock;
  category: TaskCategory;
  minutes: number;
  done: boolean;
}

export interface DailyGoal {
  id: string;
  title: string;
  targetLabel: string;
  progress: number; // 0 to 100
  done: boolean;
  sticker: StickerId;
}

export interface DailySnapshot {
  dayLabel: string; // e.g., 'Mon'
  date: string; // YYYY-MM-DD
  completionRate: number; // 0-100
  tasksCompleted: number;
}

export type HabitDayState = 'done' | 'skipped' | 'none';

export interface HabitItem {
  id: string;
  name: string;
  sticker: StickerId;
  reminderTime: string;
  cue: string;
  color: 'rose' | 'sage' | 'amber' | 'lavender' | 'sky';
  // Keyed by YYYY-MM-DD
  days: Record<string, HabitDayState>;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  time: string;
  category: 'Goals' | 'Hobby' | 'Business' | 'Wellness' | 'Cozy';
  notes?: string;
}

export interface ExerciseRecord {
  id: string;
  date: string;
  activity: string;
  durationMin: number;
  intensity: 'Gentle' | 'Moderate' | 'Energized';
  note: string;
}

export interface WorkoutPlanDay {
  day: string;
  focus: string;
  minutes: number;
  completed: boolean;
}

export type HobbyEnergy = 'Relaxed' | 'Playful' | 'Deep Focus';
export type HobbyPriority = 'High' | 'Medium' | 'Low';

export interface HobbyMilestone {
  id: string;
  title: string;
  estimatedMin: number;
  done: boolean;
}

export interface HobbyProject {
  id: string;
  title: string;
  description: string;
  milestones: HobbyMilestone[];
}

export interface HobbyItem {
  id: string;
  name: string;
  sticker: StickerId;
  color: 'rose' | 'sage' | 'amber' | 'lavender' | 'sky';
  priority: HobbyPriority;
  energy: HobbyEnergy;
  weeklyTargetMin: number;
  minutesThisWeek: number;
  projects: HobbyProject[];
}

export interface BusinessOrder {
  id: string;
  date: string;
  customer: string;
  item: string;
  saleAmount: number;
  costAmount: number;
  status: 'Packing' | 'Shipped' | 'Delivered';
}

export interface WeeklyReel {
  id: string;
  title: string;
  hook: string;
  dayLabel: string;
  filmed: boolean;
  edited: boolean;
  posted: boolean;
  views: number;
}

export interface MoodEntry {
  date: string;
  moodId: 'sunny' | 'cozy' | 'creative' | 'sleepy' | 'overwhelmed' | 'proud';
  sticker: StickerId;
  note: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  sticker: StickerId;
  color: 'rose' | 'sage' | 'amber' | 'lavender';
}

export interface ExpenseItem {
  id: string;
  date: string;
  title: string;
  category: 'Supplies' | 'Groceries' | 'Coffee & Treats' | 'Subscriptions' | 'Wellness';
  amount: number;
}

export interface WaterHistoryEntry {
  date: string;
  label: string;
  cups: number;
}
