export interface Habit {
  id: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  createdAt: string;
  completions: string[];
}

export interface HabitRequest {
  name: string;
  description: string | null;
  icon: string;
  color: string;
}