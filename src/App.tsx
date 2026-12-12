import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NavTab, PhoneShell } from './components/PhoneShell';
import { Screen1Studio } from './components/Screen1Studio';
import { Screen2Prompt } from './components/Screen2Prompt';
import { Screen3Palette } from './components/Screen3Palette';
import { Screen4Workspace } from './components/Screen4Workspace';
import { Screen5Submit } from './components/Screen5Submit';
import { Screen6Success } from './components/Screen6Success';
import { Screen7Gallery } from './components/Screen7Gallery';
import { Screen8Detail } from './components/Screen8Detail';
import { ScreenLogin } from './components/ScreenLogin';
import { ScreenProfile } from './components/ScreenProfile';
import { ScreenProgress } from './components/ScreenProgress';
import {
  DIFFICULTIES,
  generateChallengePrompt,
  pickPalette,
  pickSubject,
  pickTool,
} from './data/challenges';
import {
  ActiveChallengeState,
  ChallengePrompt,
  CompletedArtwork,
  DifficultyLevel,
  ScreenId,
  ThemeCategory,
  UserProfile,
} from './types';
import { buildShareSummary, copyToClipboard, exportShareCardPng } from './utils/share';
import {
  getCurrentUser,
  loadActiveChallenge,
  loadArtworks,
  loadPreferences,
  loadStreak,
  loginUser,
  logoutUser,
  registerUser,
  saveActiveChallenge,
  saveArtworks,
  savePreferences,
  saveStreak,
  updateUserProfile,
} from './utils/storage';

export default function App() {
  const initialUser = getCurrentUser();
  const initialPrefs = loadPreferences();

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(initialUser);
  const [selectedTheme, setSelectedTheme] = useState<ThemeCategory>(initialPrefs.theme);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | null>(
    initialPrefs.difficulty
  );

  const [artworks, setArtworks] = useState<CompletedArtwork[]>(() =>
    initialUser ? loadArtworks(initialUser.id) : []
  );
  const [streak, setStreak] = useState<number>(() =>
    initialUser ? loadStreak(initialUser.id) : 0
  );
  const [activeChallenge, setActiveChallenge] = useState<ActiveChallengeState | null>(() =>
    initialUser ? loadActiveChallenge(initialUser.id) : null
  );
  const [currentPrompt, setCurrentPrompt] = useState<ChallengePrompt | null>(() =>
    initialUser ? (loadActiveChallenge(initialUser.id)?.prompt ?? null) : null
  );

  const [screen, setScreen] = useState<ScreenId>(() => {
    if (!initialUser) return 'login';
    const active = loadActiveChallenge(initialUser.id);
    return active?.accepted ? 'workspace' : 'studio';
  });
  const [backStack, setBackStack] = useState<ScreenId[]>(() => {
    if (!initialUser) return [];
    const active = loadActiveChallenge(initialUser.id);
    return active?.accepted ? ['studio', 'prompt'] : [];
  });

  const [selectedArtwork, setSelectedArtwork] = useState<CompletedArtwork | null>(null);
  const [latestCompleted, setLatestCompleted] = useState<CompletedArtwork | null>(null);

  // Wheel animation + loading state after 'Generate prompt'
  const [wheelRotation, setWheelRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [isLoadingPrompt, setIsLoadingPrompt] = useState<boolean>(false);
  const spinTimeoutRef = useRef<number | null>(null);
  const revealTimeoutRef = useRef<number | null>(null);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const hydrateUserSession = useCallback((user: UserProfile) => {
    const userArtworks = loadArtworks(user.id);
    const userStreak = loadStreak(user.id);
    const userActive = loadActiveChallenge(user.id);
    setCurrentUser(user);
    setArtworks(userArtworks);
    setStreak(userStreak);
    setActiveChallenge(userActive);
    setCurrentPrompt(userActive?.prompt ?? null);
    setBackStack([]);
    setScreen(userActive?.accepted ? 'workspace' : 'studio');
  }, []);

  // Persist preferences
  useEffect(() => {
    savePreferences(selectedTheme, selectedDifficulty);
  }, [selectedTheme, selectedDifficulty]);

  // Persist user-scoped streak
  useEffect(() => {
    if (!currentUser) return;
    saveStreak(currentUser.id, streak);
  }, [currentUser, streak]);

  // Persist user-scoped active challenge
  useEffect(() => {
    if (!currentUser) return;
    saveActiveChallenge(currentUser.id, activeChallenge);
  }, [currentUser, activeChallenge]);

  // Countdown timer interval
  useEffect(() => {
    if (!activeChallenge?.isRunning) return;
    const interval = window.setInterval(() => {
      setActiveChallenge((prev) => {
        if (!prev || !prev.isRunning) return prev;
        if (prev.remainingSeconds <= 1) {
          return {
            ...prev,
            remainingSeconds: 0,
            isRunning: false,
            lastTickAt: null,
          };
        }
        return {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
          lastTickAt: Date.now(),
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeChallenge?.isRunning]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) window.clearTimeout(spinTimeoutRef.current);
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
      if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const navigateTo = useCallback(
    (next: ScreenId) => {
      setBackStack((prev) => [...prev, screen]);
      setScreen(next);
    },
    [screen]
  );

  const handleBack = useCallback(() => {
    setBackStack((prev) => {
      if (prev.length === 0) {
        setScreen(screen === 'detail' ? 'gallery' : 'studio');
        return [];
      }
      const nextStack = [...prev];
      const previousScreen = nextStack.pop()!;
      setScreen(previousScreen);
      return nextStack;
    });
  }, [screen]);

  const handleSelectTab = (tab: NavTab) => {
    if (isSpinning || isLoadingPrompt || !currentUser) return;

    if (tab === 'home') {
      setBackStack([]);
      setScreen('studio');
    } else if (tab === 'gallery') {
      navigateTo('gallery');
    } else if (tab === 'progress') {
      navigateTo('progress');
    } else if (tab === 'profile') {
      navigateTo('profile');
    } else if (tab === 'create') {
      if (activeChallenge?.accepted) {
        setBackStack(['studio', 'prompt']);
        setScreen('workspace');
      } else if (currentPrompt) {
        setBackStack(['studio']);
        setScreen('prompt');
      } else {
        const effectiveDifficulty: DifficultyLevel = selectedDifficulty ?? 'Moderate';
        const generated = generateChallengePrompt(selectedTheme, effectiveDifficulty);
        setCurrentPrompt(generated);
        setBackStack(['studio']);
        setScreen('prompt');
      }
    }
  };

  // Auth Handlers
  const handleLogin = (email: string, password: string): { error?: string } => {
    const res = loginUser(email, password);
    if (res.user) {
      hydrateUserSession(res.user);
      showToast(`Welcome back, ${res.user.name}`);
      return {};
    }
    return { error: res.error };
  };

  const handleRegister = (
    name: string,
    email: string,
    password: string
  ): { error?: string } => {
    const res = registerUser(name, email, password);
    if (res.user) {
      hydrateUserSession(res.user);
      showToast(`Studio created for ${res.user.name}`);
      return {};
    }
    return { error: res.error };
  };

  const handleGuestContinue = () => {
    const guestNum = Math.floor(100 + Math.random() * 900);
    const res = registerUser(
      `Guest Artist ${guestNum}`,
      `guest${Date.now()}@blossoms.studio`,
      'guest-pass'
    );
    if (res.user) {
      hydrateUserSession(res.user);
      showToast('Started new guest studio');
    }
  };

  const handleUpdateProfile = (updated: UserProfile) => {
    updateUserProfile(updated);
    setCurrentUser(updated);
    showToast('Profile saved');
  };

  const handleSignOut = () => {
    logoutUser();
    setCurrentUser(null);
    setActiveChallenge(null);
    setCurrentPrompt(null);
    setArtworks([]);
    setStreak(0);
    setBackStack([]);
    setScreen('login');
  };

  // Screen 1: Spin Wheel -> 1.9s spin -> 950ms loading state -> Screen 2
  const handleSpinWheel = () => {
    if (isSpinning || isLoadingPrompt) return;

    const effectiveDifficulty: DifficultyLevel =
      selectedDifficulty ??
      DIFFICULTIES[Math.floor(Math.random() * DIFFICULTIES.length)].id;

    const extraTurns = 1440 + Math.floor(Math.random() * 720);
    const nextAngle = wheelRotation + extraTurns;
    setWheelRotation(nextAngle);
    setIsSpinning(true);

    spinTimeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setIsLoadingPrompt(true);

      const generated = generateChallengePrompt(selectedTheme, effectiveDifficulty);
      setCurrentPrompt(generated);

      revealTimeoutRef.current = window.setTimeout(() => {
        setIsLoadingPrompt(false);
        setBackStack(['studio']);
        setScreen('prompt');
      }, 1200);
    }, 1950);
  };

  const handleCancelLoading = () => {
    if (revealTimeoutRef.current) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
    setIsLoadingPrompt(false);
  };

  // Screen 2: Individual Rerolls + Full Reroll
  const handleRerollSubject = () => {
    if (!currentPrompt) return;
    const nextSubject = pickSubject(
      currentPrompt.theme,
      currentPrompt.difficulty,
      currentPrompt.subject.id
    );
    const updated = { ...currentPrompt, subject: nextSubject };
    setCurrentPrompt(updated);
    if (activeChallenge && activeChallenge.prompt.id === updated.id) {
      setActiveChallenge({ ...activeChallenge, prompt: updated });
    }
  };

  const handleRerollPalette = () => {
    if (!currentPrompt) return;
    const nextPalette = pickPalette(currentPrompt.palette.id);
    const updated = { ...currentPrompt, palette: nextPalette };
    setCurrentPrompt(updated);
    if (activeChallenge && activeChallenge.prompt.id === updated.id) {
      setActiveChallenge({ ...activeChallenge, prompt: updated });
    }
  };

  const handleRerollTool = () => {
    if (!currentPrompt) return;
    const nextTool = pickTool(currentPrompt.difficulty, currentPrompt.tool.id);
    const updated = { ...currentPrompt, tool: nextTool };
    setCurrentPrompt(updated);
    if (activeChallenge && activeChallenge.prompt.id === updated.id) {
      setActiveChallenge({ ...activeChallenge, prompt: updated });
    }
  };

  const handleRerollAll = () => {
    if (!currentPrompt) return;
    const updated: ChallengePrompt = {
      ...currentPrompt,
      subject: pickSubject(currentPrompt.theme, currentPrompt.difficulty, currentPrompt.subject.id),
      palette: pickPalette(currentPrompt.palette.id),
      tool: pickTool(currentPrompt.difficulty, currentPrompt.tool.id),
    };
    setCurrentPrompt(updated);
    if (activeChallenge && activeChallenge.prompt.id === updated.id) {
      setActiveChallenge({ ...activeChallenge, prompt: updated });
    }
  };

  // Screen 2 -> Screen 4 Accept Challenge
  const handleAcceptChallenge = () => {
    if (!currentPrompt) return;
    const defaultSeconds = 10 * 60;
    const newActive: ActiveChallengeState = {
      prompt: currentPrompt,
      accepted: true,
      totalSeconds: defaultSeconds,
      remainingSeconds: defaultSeconds,
      isRunning: true,
      lastTickAt: Date.now(),
    };
    setActiveChallenge(newActive);
    navigateTo('workspace');
  };

  // Screen 4 Timer Controls
  const handleToggleTimer = () => {
    setActiveChallenge((prev) => {
      if (!prev) return prev;
      if (prev.remainingSeconds === 0) {
        return {
          ...prev,
          remainingSeconds: prev.totalSeconds,
          isRunning: true,
          lastTickAt: Date.now(),
        };
      }
      const nextRunning = !prev.isRunning;
      return {
        ...prev,
        isRunning: nextRunning,
        lastTickAt: nextRunning ? Date.now() : null,
      };
    });
  };

  const handleResetTimer = (minutes?: number) => {
    setActiveChallenge((prev) => {
      if (!prev) return prev;
      const nextTotal = minutes ? minutes * 60 : prev.totalSeconds;
      return {
        ...prev,
        totalSeconds: nextTotal,
        remainingSeconds: nextTotal,
        isRunning: false,
        lastTickAt: null,
      };
    });
  };

  // Copy helper with mint-teal toast
  const handleCopyText = async (text: string, toastText: string) => {
    await copyToClipboard(text);
    showToast(toastText);
  };

  // Screen 5 -> Screen 6 Submit Artwork (with real storage error handling)
  const handleSubmitArtwork = (payload: {
    title: string;
    imageUrl: string;
    rating: number;
    reflection: string;
  }): { error?: string } => {
    if (!activeChallenge || !currentUser) {
      return { error: 'Upload failed, try again' };
    }

    const spent = Math.max(
      60,
      activeChallenge.totalSeconds - activeChallenge.remainingSeconds
    );

    const newArtwork: CompletedArtwork = {
      id: `art-${Date.now()}`,
      title: payload.title,
      imageUrl: payload.imageUrl,
      theme: activeChallenge.prompt.theme,
      difficulty: activeChallenge.prompt.difficulty,
      rating: payload.rating,
      reflection: payload.reflection,
      timeSpentSeconds: spent,
      prompt: activeChallenge.prompt,
      completedAt: new Date().toISOString(),
    };

    const nextArtworks = [newArtwork, ...artworks];
    const saved = saveArtworks(currentUser.id, nextArtworks);
    if (!saved) {
      return { error: 'Upload failed, try again' };
    }

    setArtworks(nextArtworks);
    setStreak((prev) => prev + 1);
    setLatestCompleted(newArtwork);
    setActiveChallenge(null);
    navigateTo('success');
    return {};
  };

  // Screen 8 Share Card action
  const handleShareCard = async (artwork: CompletedArtwork) => {
    const summary = buildShareSummary(artwork);
    await copyToClipboard(summary);
    await exportShareCardPng(artwork);
    showToast('Share card copied & PNG exported');
  };

  const activeTab: NavTab =
    screen === 'gallery' || screen === 'detail'
      ? 'gallery'
      : screen === 'progress'
        ? 'progress'
        : screen === 'profile'
          ? 'profile'
          : screen === 'prompt' ||
              screen === 'palette' ||
              screen === 'workspace' ||
              screen === 'submit' ||
              screen === 'success'
            ? 'create'
            : 'home';

  const previousScreen = backStack[backStack.length - 1];
  const activePalette =
    previousScreen === 'workspace'
      ? (activeChallenge?.prompt.palette ?? currentPrompt?.palette ?? null)
      : (currentPrompt?.palette ?? activeChallenge?.prompt.palette ?? null);

  return (
    <PhoneShell
      activeTab={activeTab}
      currentScreen={screen}
      onSelectTab={handleSelectTab}
      toastMessage={toastMessage}
      hasActiveTimerRunning={Boolean(activeChallenge?.isRunning)}
      hideNav={!currentUser || screen === 'login'}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col min-h-0"
        >
          {(!currentUser || screen === 'login') && (
            <ScreenLogin
              onLogin={handleLogin}
              onRegister={handleRegister}
              onGuestContinue={handleGuestContinue}
            />
          )}

          {currentUser && screen === 'studio' && (
            <Screen1Studio
              selectedTheme={selectedTheme}
              selectedDifficulty={selectedDifficulty}
              onSelectTheme={setSelectedTheme}
              onSelectDifficulty={setSelectedDifficulty}
              wheelRotation={wheelRotation}
              isSpinning={isSpinning}
              isLoadingPrompt={isLoadingPrompt}
              onSpin={handleSpinWheel}
              onCancelLoading={handleCancelLoading}
              activeChallenge={activeChallenge}
              onResumeChallenge={() => {
                if (activeChallenge) {
                  setCurrentPrompt(activeChallenge.prompt);
                  setBackStack(['studio']);
                  setScreen('workspace');
                }
              }}
            />
          )}

          {currentUser && screen === 'prompt' && currentPrompt && (
            <Screen2Prompt
              prompt={currentPrompt}
              onBack={() => {
                setBackStack([]);
                setScreen('studio');
              }}
              onRerollSubject={handleRerollSubject}
              onRerollPalette={handleRerollPalette}
              onRerollTool={handleRerollTool}
              onRerollAll={handleRerollAll}
              onInspectPalette={() => navigateTo('palette')}
              onAcceptChallenge={handleAcceptChallenge}
            />
          )}

          {currentUser && screen === 'palette' && activePalette && (
            <Screen3Palette
              palette={activePalette}
              onBack={handleBack}
              onCopyText={handleCopyText}
            />
          )}

          {currentUser && screen === 'workspace' && activeChallenge && (
            <Screen4Workspace
              activeChallenge={activeChallenge}
              onBack={() => {
                setCurrentPrompt(activeChallenge.prompt);
                setBackStack(['studio']);
                setScreen('prompt');
              }}
              onToggleTimer={handleToggleTimer}
              onResetTimer={handleResetTimer}
              onInspectPalette={() => navigateTo('palette')}
              onCopyHex={(hex) => handleCopyText(hex, `Copied ${hex} to clipboard`)}
              onCompleteAndUpload={() => {
                setActiveChallenge((prev) =>
                  prev ? { ...prev, isRunning: false, lastTickAt: null } : prev
                );
                navigateTo('submit');
              }}
            />
          )}

          {currentUser && screen === 'submit' && activeChallenge && (
            <Screen5Submit
              activeChallenge={activeChallenge}
              onBack={handleBack}
              onSubmitArtwork={handleSubmitArtwork}
            />
          )}

          {currentUser && screen === 'success' && latestCompleted && (
            <Screen6Success
              artwork={latestCompleted}
              streak={streak}
              onBack={() => {
                setBackStack([]);
                setScreen('studio');
              }}
              onOpenGallery={() => {
                setBackStack(['studio']);
                setScreen('gallery');
              }}
              onNewChallenge={() => {
                setBackStack([]);
                setScreen('studio');
              }}
            />
          )}

          {currentUser && screen === 'gallery' && (
            <Screen7Gallery
              artworks={artworks}
              onBack={handleBack}
              onSelectArtwork={(art) => {
                setSelectedArtwork(art);
                navigateTo('detail');
              }}
              onStartNewChallenge={() => {
                setBackStack([]);
                setScreen('studio');
              }}
            />
          )}

          {currentUser && screen === 'detail' && selectedArtwork && (
            <Screen8Detail
              artwork={selectedArtwork}
              onBack={handleBack}
              onShareCard={handleShareCard}
              onCopyHex={(hex) => handleCopyText(hex, `Copied ${hex} to clipboard`)}
            />
          )}

          {currentUser && screen === 'progress' && (
            <ScreenProgress
              artworks={artworks}
              streak={streak}
              dailyGoalMinutes={currentUser.dailyGoalMinutes}
              onBack={handleBack}
              onSelectArtwork={(art) => {
                setSelectedArtwork(art);
                navigateTo('detail');
              }}
              onStartNewChallenge={() => {
                setBackStack([]);
                setScreen('studio');
              }}
            />
          )}

          {currentUser && screen === 'profile' && (
            <ScreenProfile
              user={currentUser}
              artworks={artworks}
              streak={streak}
              onBack={handleBack}
              onUpdateProfile={handleUpdateProfile}
              onSignOut={handleSignOut}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </PhoneShell>
  );
}
