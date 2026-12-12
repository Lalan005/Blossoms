import React from 'react';
import { ArrowLeft, Clock, Flame, Flower2, Layers, Star } from 'lucide-react';
import { THEMES } from '../data/challenges';
import { CompletedArtwork } from '../types';
import { formatReadableTime } from '../utils/share';
import { ArtworkVisual } from './ArtworkVisual';

interface ScreenProgressProps {
  artworks: CompletedArtwork[];
  streak: number;
  dailyGoalMinutes: number;
  onBack: () => void;
  onSelectArtwork: (artwork: CompletedArtwork) => void;
  onStartNewChallenge: () => void;
}

const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export const ScreenProgress: React.FC<ScreenProgressProps> = ({
  artworks,
  streak,
  dailyGoalMinutes,
  onBack,
  onSelectArtwork,
  onStartNewChallenge,
}) => {
  const totalSeconds = artworks.reduce((acc, item) => acc + item.timeSpentSeconds, 0);
  const totalMinutes = Math.round(totalSeconds / 60);
  const avgRating =
    artworks.length > 0
      ? (artworks.reduce((acc, item) => acc + item.rating, 0) / artworks.length).toFixed(1)
      : '—';

  // Compute today's practice minutes vs dailyGoalMinutes
  const todayStr = new Date().toDateString();
  const todayMinutes = Math.round(
    artworks
      .filter((a) => new Date(a.completedAt).toDateString() === todayStr)
      .reduce((acc, a) => acc + a.timeSpentSeconds, 0) / 60
  );
  const goalPct =
    dailyGoalMinutes > 0
      ? Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100))
      : 0;

  // Compute which weekdays in the current week have completed studies (Mon=0..Sun=6)
  const now = new Date();
  const startOfWeek = new Date(now);
  const currentDayIndex = (now.getDay() + 6) % 7; // Mon=0..Sun=6
  startOfWeek.setDate(now.getDate() - currentDayIndex);
  startOfWeek.setHours(0, 0, 0, 0);

  const activeWeekdays = new Set<number>();
  artworks.forEach((art) => {
    const d = new Date(art.completedAt);
    if (d >= startOfWeek) {
      activeWeekdays.add((d.getDay() + 6) % 7);
    }
  });

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header with Working Back Path matching Figma */}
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
        <div>
          <h2 className="font-display text-[21px] font-bold text-[#1D4339]">Your progress</h2>
          <p className="mt-0.5 text-xs text-[#6E7771]">A little practice. A little growth.</p>
        </div>

        {/* Streak & Today's Goal Card */}
        <section className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-[#6E7771]">Current streak</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-bold font-mono-tabular text-[#1D4339]">
                  {streak}
                </span>
                <span className="text-sm font-medium text-[#6E7771]">
                  {streak === 1 ? 'day' : 'days'}
                </span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-[#F8E3EC] flex items-center justify-center text-[#BA3B6B]">
              <Flame className="h-6 w-6" />
            </div>
          </div>

          {/* Weekly Activity Strip */}
          <div className="grid grid-cols-7 gap-1.5 pt-1 border-t border-[#F0EAE0]">
            {WEEK_DAYS.map((day, idx) => {
              const active = activeWeekdays.has(idx);
              const isToday = idx === currentDayIndex;
              return (
                <div key={`${day}-${idx}`} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-medium text-[#6E7771]">{day}</span>
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold ${
                      active
                        ? 'bg-[#226A5C] text-white'
                        : isToday
                          ? 'bg-[#F8E3EC] text-[#BA3B6B] ring-1 ring-[#BA3B6B]/40'
                          : 'bg-[#FAF6EE] text-[#9AA29C]'
                    }`}
                  >
                    {active ? '✓' : '·'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Daily Goal Progress */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#6E7771]">Today’s practice</span>
              <span className="font-mono-tabular font-semibold text-[#1D4339]">
                {todayMinutes} / {dailyGoalMinutes} min
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#DCECE4] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#226A5C] transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Real Studio Metrics */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#6E7771]">
              <Flower2 className="h-3 w-3 text-[#226A5C]" />
              <span>Studies</span>
            </div>
            <div className="mt-1 font-display text-xl font-bold font-mono-tabular text-[#1D4339]">
              {artworks.length}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#6E7771]">
              <Clock className="h-3 w-3 text-[#BA3B6B]" />
              <span>Time</span>
            </div>
            <div className="mt-1 font-display text-xl font-bold font-mono-tabular text-[#1D4339]">
              {totalMinutes}m
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E5E0D5] p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#6E7771]">
              <Star className="h-3 w-3 text-[#BA3B6B]" />
              <span>Avg rating</span>
            </div>
            <div className="mt-1 font-display text-xl font-bold font-mono-tabular text-[#1D4339]">
              {avgRating}
            </div>
          </div>
        </div>

        {/* Theme Distribution */}
        <section className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4339]">
            <Layers className="h-3.5 w-3.5 text-[#226A5C]" />
            <span>Themes practiced</span>
          </div>

          <div className="space-y-2">
            {THEMES.map((theme) => {
              const count = artworks.filter((a) => a.theme === theme.id).length;
              const pct = artworks.length > 0 ? Math.round((count / artworks.length) * 100) : 0;
              return (
                <div key={theme.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#1D4339] font-medium">{theme.id}</span>
                    <span className="font-mono-tabular text-[#6E7771]">{count}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#DCECE4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#226A5C] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Studies or Empty State Callout */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#1D4339]">Recent studies</h3>
            <button
              type="button"
              onClick={onStartNewChallenge}
              className="text-xs font-semibold text-[#BA3B6B] hover:underline cursor-pointer"
            >
              New prompt
            </button>
          </div>

          {artworks.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E5E0D5] p-4 text-center">
              <p className="text-xs text-[#6E7771]">
                No completed studies yet. Finish a challenge to start logging your real numbers.
              </p>
              <button
                type="button"
                onClick={onStartNewChallenge}
                className="mt-3 min-h-[38px] rounded-xl bg-[#BA3B6B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A6305D] transition-colors cursor-pointer"
              >
                Generate prompt
              </button>
            </div>
          ) : (
            artworks.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectArtwork(item)}
                className="w-full rounded-xl bg-white border border-[#E5E0D5] hover:border-[#BA3B6B]/45 p-2.5 flex items-center gap-3 text-left transition-all active:scale-[0.98] cursor-pointer"
              >
                <div className="h-11 w-11 shrink-0 rounded-lg overflow-hidden bg-[#FAF6EE]">
                  <ArtworkVisual
                    imageUrl={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-[#1D4339] truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#6E7771]">
                    {item.theme} · {formatReadableTime(item.timeSpentSeconds)} · ★ {item.rating}/5
                  </div>
                </div>
              </button>
            ))
          )}
        </section>
      </div>
    </div>
  );
};
