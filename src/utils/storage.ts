import {
  ActiveChallengeState,
  CompletedArtwork,
  DifficultyLevel,
  ThemeCategory,
  UserProfile,
} from '../types';

interface StoredAccount {
  profile: UserProfile;
  password: string;
}

const KEYS = {
  ACCOUNTS: 'blossoms_accounts_v1',
  SESSION: 'blossoms_session_user_id_v1',
  THEME: 'blossoms_selected_theme_v2',
  DIFFICULTY: 'blossoms_selected_difficulty_v2',
};

function userKey(userId: string, suffix: string): string {
  return `blossoms_user_${userId}_${suffix}_v1`;
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(KEYS.ACCOUNTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(KEYS.ACCOUNTS, JSON.stringify(accounts));
  } catch {
    // Ignore
  }
}

export function getCurrentUser(): UserProfile | null {
  try {
    const userId = localStorage.getItem(KEYS.SESSION);
    if (!userId) return null;
    const accounts = loadAccounts();
    const match = accounts.find((a) => a.profile.id === userId);
    return match ? match.profile : null;
  } catch {
    return null;
  }
}

export function registerUser(
  name: string,
  email: string,
  password: string
): { user?: UserProfile; error?: string } {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name.trim();

  if (!cleanName) {
    return { error: 'Please enter your name.' };
  }
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { error: 'Please enter a valid email address.' };
  }
  if (password.length < 4) {
    return { error: 'Password must be at least 4 characters.' };
  }

  const accounts = loadAccounts();
  if (accounts.some((a) => a.profile.email.toLowerCase() === cleanEmail)) {
    return { error: 'An account with this email already exists. Try signing in.' };
  }

  const newProfile: UserProfile = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    email: cleanEmail,
    dailyGoalMinutes: 10,
    createdAt: new Date().toISOString(),
  };

  saveAccounts([...accounts, { profile: newProfile, password }]);
  localStorage.setItem(KEYS.SESSION, newProfile.id);

  // Initialize empty gallery & 0 streak for new users
  saveArtworks(newProfile.id, []);
  saveStreak(newProfile.id, 0);

  return { user: newProfile };
}

export function loginUser(
  email: string,
  password: string
): { user?: UserProfile; error?: string } {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!password) {
    return { error: 'Please enter your password.' };
  }

  const accounts = loadAccounts();
  const match = accounts.find((a) => a.profile.email.toLowerCase() === cleanEmail);

  if (!match) {
    return { error: 'No account found for that email. Create an account first.' };
  }
  if (match.password !== password) {
    return { error: 'Incorrect password. Please try again.' };
  }

  localStorage.setItem(KEYS.SESSION, match.profile.id);
  return { user: match.profile };
}

export function updateUserProfile(updated: UserProfile): void {
  const accounts = loadAccounts();
  const next = accounts.map((acc) =>
    acc.profile.id === updated.id ? { ...acc, profile: updated } : acc
  );
  saveAccounts(next);
}

export function logoutUser(): void {
  try {
    localStorage.removeItem(KEYS.SESSION);
  } catch {
    // Ignore
  }
}

export function loadArtworks(userId: string): CompletedArtwork[] {
  try {
    const raw = localStorage.getItem(userKey(userId, 'artworks'));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveArtworks(userId: string, artworks: CompletedArtwork[]): boolean {
  try {
    localStorage.setItem(userKey(userId, 'artworks'), JSON.stringify(artworks));
    return true;
  } catch {
    return false;
  }
}

export function loadStreak(userId: string): number {
  try {
    const raw = localStorage.getItem(userKey(userId, 'streak'));
    if (raw === null) return 0;
    const num = parseInt(raw, 10);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  } catch {
    return 0;
  }
}

export function saveStreak(userId: string, streak: number): void {
  try {
    localStorage.setItem(userKey(userId, 'streak'), String(streak));
  } catch {
    // Ignore
  }
}

export function loadActiveChallenge(userId: string): ActiveChallengeState | null {
  try {
    const raw = localStorage.getItem(userKey(userId, 'active'));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveChallengeState;
    if (!parsed || !parsed.prompt) return null;

    if (parsed.isRunning && parsed.lastTickAt) {
      const elapsedSinceLastTick = Math.floor((Date.now() - parsed.lastTickAt) / 1000);
      if (elapsedSinceLastTick > 0) {
        parsed.remainingSeconds = Math.max(0, parsed.remainingSeconds - elapsedSinceLastTick);
        parsed.lastTickAt = Date.now();
        if (parsed.remainingSeconds === 0) {
          parsed.isRunning = false;
        }
      }
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveChallenge(
  userId: string,
  active: ActiveChallengeState | null
): void {
  try {
    const key = userKey(userId, 'active');
    if (!active) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(active));
    }
  } catch {
    // Ignore
  }
}

export function loadPreferences(): {
  theme: ThemeCategory;
  difficulty: DifficultyLevel | null;
} {
  try {
    const theme = (localStorage.getItem(KEYS.THEME) as ThemeCategory) || 'Botanical';
    const diffRaw = localStorage.getItem(KEYS.DIFFICULTY);
    const difficulty =
      diffRaw === 'Easy' || diffRaw === 'Moderate' || diffRaw === 'Hardcore'
        ? diffRaw
        : diffRaw === 'none'
          ? null
          : 'Moderate';
    return { theme, difficulty };
  } catch {
    return { theme: 'Botanical', difficulty: 'Moderate' };
  }
}

export function savePreferences(theme: ThemeCategory, difficulty: DifficultyLevel | null): void {
  try {
    localStorage.setItem(KEYS.THEME, theme);
    localStorage.setItem(KEYS.DIFFICULTY, difficulty ?? 'none');
  } catch {
    // Ignore
  }
}

export function readAndCompressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Upload failed, try again'));
      return;
    }
    if (file.size === 0 || file.size > 15 * 1024 * 1024) {
      reject(new Error('Upload failed, try again'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Upload failed, try again'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (!dataUrl || typeof dataUrl !== 'string') {
        reject(new Error('Upload failed, try again'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          reject(new Error('Upload failed, try again'));
        }
      };
      img.onerror = () => reject(new Error('Upload failed, try again'));
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
