import React from 'react';
import { BarChart3, Check, Home, LayoutGrid, Sparkles, User } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenId } from '../types';

export type NavTab = 'home' | 'create' | 'gallery' | 'progress' | 'profile';

interface PhoneShellProps {
  children: React.ReactNode;
  activeTab: NavTab;
  currentScreen: ScreenId;
  onSelectTab: (tab: NavTab) => void;
  toastMessage: string | null;
  hasActiveTimerRunning: boolean;
  hideNav?: boolean;
}

export const PhoneShell: React.FC<PhoneShellProps> = ({
  children,
  activeTab,
  currentScreen,
  onSelectTab,
  toastMessage,
  hasActiveTimerRunning,
  hideNav = false,
}) => {
  const tabs: { id: NavTab; label: string; icon: React.ComponentType<any>; showDot?: boolean }[] = [
    { id: 'home', label: 'Home', icon: Home },
    {
      id: 'create',
      label: 'Create',
      icon: Sparkles,
      showDot: hasActiveTimerRunning && currentScreen !== 'workspace',
    },
    { id: 'gallery', label: 'Gallery', icon: LayoutGrid },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-dvh w-full bg-[#2B2D2C] flex items-center justify-center md:p-6">
      {/* 390 x 844 mobile viewport centered on desktop, full-screen on mobile */}
      <div className="relative w-full h-dvh md:w-[390px] md:h-[844px] bg-[#FAF6EE] text-[#1D4339] md:rounded-[34px] md:shadow-[0_28px_80px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden">
        {/* Main scrollable viewport area */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          {children}

          {/* Mint-teal (#2EC4B6) confirmation toast */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute bottom-3 left-4 right-4 z-50 flex items-center gap-2.5 rounded-xl bg-[#2EC4B6] px-3.5 py-2.5 text-[#082420] shadow-lg shadow-black/15"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/35">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span className="text-xs font-semibold leading-tight truncate">
                  {toastMessage}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating White Rounded Bottom Nav (5 tabs: Home / Create / Gallery / Progress / Profile) */}
        {!hideNav && (
          <div className="shrink-0 px-3.5 pb-3 pt-1 bg-[#FAF6EE]">
            <nav
              aria-label="Primary Navigation"
              className="h-[62px] rounded-2xl bg-white border border-[#E5E0D5] px-1 grid grid-cols-5 items-center shadow-[0_2px_10px_rgba(29,67,57,0.04)]"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex flex-col items-center justify-center h-[50px] rounded-xl transition-all duration-150 active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-[#F8E3EC] text-[#BA3B6B]'
                        : 'text-[#4E5650] hover:bg-[#FAF6EE]'
                    }`}
                  >
                    <div className="relative">
                      <Icon
                        className="h-[17px] w-[17px]"
                        strokeWidth={isActive ? 2.1 : 1.75}
                      />
                      {tab.showDot && (
                        <span
                          aria-label="Timer running"
                          className="absolute -top-0.5 -right-1.5 h-2 w-2 rounded-full bg-[#226A5C] ring-2 ring-white"
                        />
                      )}
                    </div>
                    <span className="mt-0.5 text-[10px] font-medium tracking-tight">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};
