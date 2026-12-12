import React, { useState } from 'react';
import { ArrowLeft, Check, Clock, Flame, Flower2, LogOut, Pencil } from 'lucide-react';
import { CompletedArtwork, UserProfile } from '../types';

interface ScreenProfileProps {
  user: UserProfile;
  artworks: CompletedArtwork[];
  streak: number;
  onBack: () => void;
  onUpdateProfile: (updated: UserProfile) => void;
  onSignOut: () => void;
}

const GOAL_OPTIONS = [10, 20, 30];

export const ScreenProfile: React.FC<ScreenProfileProps> = ({
  user,
  artworks,
  streak,
  onBack,
  onUpdateProfile,
  onSignOut,
}) => {
  const [editingName, setEditingName] = useState<boolean>(false);
  const [draftName, setDraftName] = useState<string>(user.name);

  const totalMinutes = Math.round(
    artworks.reduce((acc, item) => acc + item.timeSpentSeconds, 0) / 60
  );

  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'B';

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  const handleSaveName = () => {
    const clean = draftName.trim();
    if (clean) {
      onUpdateProfile({ ...user, name: clean });
    } else {
      setDraftName(user.name);
    }
    setEditingName(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header matching Figma */}
      <header className="shrink-0 relative flex items-center justify-center px-4 h-[56px] border-b border-[#E3DDD0]">
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 min-h-[34px] px-3 py-1 rounded-xl bg-white border border-[#E5E0D5] flex items-center gap-1 text-xs font-medium text-[#1D4339] hover:border-[#BA3B6B]/40 transition-all active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>
        <span className="font-display italic font-bold text-[22px] text-[#1D4339] leading-none">
          Blossoms
        </span>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-3.5">
        <h2 className="font-display text-[21px] font-bold text-[#1D4339]">Artist profile</h2>

        {/* User Identity Card */}
        <section className="rounded-2xl bg-white border border-[#E5E0D5] p-4 flex items-center gap-3.5">
          <div className="h-14 w-14 shrink-0 rounded-full bg-[#DCECE4] border border-[#C6DDD1] flex items-center justify-center font-display text-lg font-bold text-[#1D4339]">
            {initials}
          </div>

          <div className="flex-1 min-w-0">
            {editingName ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={32}
                  autoFocus
                  className="flex-1 min-w-0 rounded-lg bg-[#FAF6EE] border border-[#BA3B6B] px-2.5 py-1 text-sm font-semibold text-[#1D4339] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveName}
                  aria-label="Save name"
                  className="h-8 w-8 rounded-lg bg-[#226A5C] text-white flex items-center justify-center cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-[16px] font-bold text-[#1D4339] truncate">
                  {user.name}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(user.name);
                    setEditingName(true);
                  }}
                  aria-label="Edit artist name"
                  className="p-1 rounded-md text-[#6E7771] hover:text-[#BA3B6B] cursor-pointer"
                >
                  <Pencil className="h-3 w-3" />
                </button>
              </div>
            )}
            <p className="text-xs text-[#6E7771] truncate">{user.email}</p>
            <p className="mt-0.5 text-[11px] text-[#868E88]">Joined {memberSince}</p>
          </div>
        </section>

        {/* Lifetime Numbers */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3 text-center">
            <Flower2 className="h-4 w-4 text-[#226A5C] mx-auto mb-1" />
            <div className="font-display text-lg font-bold font-mono-tabular text-[#1D4339] leading-none">
              {artworks.length}
            </div>
            <div className="mt-1 text-[10.5px] text-[#6E7771]">Studies</div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3 text-center">
            <Flame className="h-4 w-4 text-[#BA3B6B] mx-auto mb-1" />
            <div className="font-display text-lg font-bold font-mono-tabular text-[#1D4339] leading-none">
              {streak}
            </div>
            <div className="mt-1 text-[10.5px] text-[#6E7771]">Day streak</div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3 text-center">
            <Clock className="h-4 w-4 text-[#226A5C] mx-auto mb-1" />
            <div className="font-display text-lg font-bold font-mono-tabular text-[#1D4339] leading-none">
              {totalMinutes}m
            </div>
            <div className="mt-1 text-[10.5px] text-[#6E7771]">Practice</div>
          </div>
        </div>

        {/* Daily Goal Setting */}
        <section className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1D4339]">Daily studio goal</span>
            <span className="font-mono-tabular text-xs font-medium text-[#226A5C]">
              {user.dailyGoalMinutes} min / day
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {GOAL_OPTIONS.map((mins) => {
              const active = user.dailyGoalMinutes === mins;
              return (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onUpdateProfile({ ...user, dailyGoalMinutes: mins })}
                  className={`min-h-[36px] rounded-xl font-mono-tabular text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-[#DCECE4] text-[#1D4339] border border-[#226A5C]/40'
                      : 'bg-[#FAF6EE] text-[#6E7771] border border-[#E5E0D5] hover:text-[#1D4339]'
                  }`}
                >
                  {mins} min
                </button>
              );
            })}
          </div>
        </section>

        {/* Sign Out */}
        <button
          type="button"
          onClick={onSignOut}
          className="w-full min-h-[46px] rounded-xl bg-white border border-[#E5E0D5] hover:border-[#BA3B6B]/50 px-4 py-2.5 text-xs font-semibold text-[#BA3B6B] flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
};
