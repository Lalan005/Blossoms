export type ThemeCategory = 'Botanical' | 'Character' | 'Environment' | 'Prop';

export type DifficultyLevel = 'Easy' | 'Moderate' | 'Hardcore';

export type ScreenId =
  | 'login'
  | 'studio'
  | 'prompt'
  | 'palette'
  | 'workspace'
  | 'submit'
  | 'success'
  | 'gallery'
  | 'detail'
  | 'progress'
  | 'profile';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  dailyGoalMinutes: number;
  createdAt: string;
}

export interface PaletteColor {
  hex: string;
  name: string;
  role: 'Primary' | 'Accent' | 'Shadow' | 'Highlight';
}

export interface PaletteSpec {
  id: string;
  name: string;
  mood: string;
  colors: PaletteColor[];
}

export interface SubjectSpec {
  id: string;
  title: string;
  description: string;
  theme: ThemeCategory;
  difficultyBias?: DifficultyLevel;
}

export interface ToolSpec {
  id: string;
  name: string;
  rule: string;
  difficulty: DifficultyLevel;
}

export interface ChallengePrompt {
  id: string;
  theme: ThemeCategory;
  difficulty: DifficultyLevel;
  subject: SubjectSpec;
  palette: PaletteSpec;
  tool: ToolSpec;
  createdAt: number;
}

export interface ActiveChallengeState {
  prompt: ChallengePrompt;
  accepted: boolean;
  totalSeconds: number;
  remainingSeconds: number;
  isRunning: boolean;
  lastTickAt: number | null;
}

export interface CompletedArtwork {
  id: string;
  title: string;
  imageUrl: string;
  theme: ThemeCategory;
  difficulty: DifficultyLevel;
  rating: number; // 1 to 5
  reflection: string;
  timeSpentSeconds: number;
  prompt: ChallengePrompt;
  completedAt: string; // ISO string
}
