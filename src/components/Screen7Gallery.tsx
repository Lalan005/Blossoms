import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, SquarePlus } from 'lucide-react';
import { CompletedArtwork } from '../types';
import { ArtworkVisual } from './ArtworkVisual';

interface Screen7GalleryProps {
  artworks: CompletedArtwork[];
  onBack: () => void;
  onSelectArtwork: (artwork: CompletedArtwork) => void;
  onStartNewChallenge: () => void;
}

export const Screen7Gallery: React.FC<Screen7GalleryProps> = ({
  artworks,
  onBack,
  onSelectArtwork,
  onStartNewChallenge,
}) => {
  const [previewEmpty, setPreviewEmpty] = useState<boolean>(false);
  const visibleArtworks = previewEmpty ? [] : artworks;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header matching Figma Screen 6 */}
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

      {/* Scrollable Gallery Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-4 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <h2 className="font-display text-[20px] font-bold text-[#1D4339] leading-tight">
            Your botanical gallery
          </h2>

          {artworks.length > 0 && (
            <button
              type="button"
              role="switch"
              aria-checked={previewEmpty}
              onClick={() => setPreviewEmpty((prev) => !prev)}
              className={`shrink-0 min-h-[30px] rounded-full px-2.5 py-1 text-[10.5px] font-medium border flex items-center gap-1 transition-all active:scale-95 cursor-pointer ${
                previewEmpty
                  ? 'bg-[#DCECE4] border-[#226A5C]/40 text-[#1D4339]'
                  : 'bg-white border-[#E5E0D5] text-[#6E7771] hover:text-[#1D4339]'
              }`}
            >
              {previewEmpty ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              <span>{previewEmpty ? 'Exit empty' : 'Empty state'}</span>
            </button>
          )}
        </div>

        {visibleArtworks.length === 0 ? (
          /* Empty Gallery Card matching "Gallery · Empty" Figma screen */
          <div className="mt-2 rounded-2xl bg-white border border-[#E5E0D5] px-5 py-9 flex flex-col items-center text-center shadow-[0_2px_10px_rgba(29,67,57,0.03)]">
            <div className="h-14 w-14 rounded-2xl bg-[#DCECE4] flex items-center justify-center text-[#226A5C]">
              <SquarePlus className="h-6 w-6" strokeWidth={1.75} />
            </div>

            <h3 className="mt-4 font-display text-[17px] font-bold text-[#1D4339]">
              No studies yet
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6E7771] max-w-[235px]">
              Finish a drawing challenge and upload your work to see it here.
            </p>

            <button
              type="button"
              onClick={onStartNewChallenge}
              className="mt-5 w-full min-h-[46px] rounded-xl bg-[#BA3B6B] hover:bg-[#A6305D] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-all active:scale-[0.98] cursor-pointer"
            >
              Start a challenge
            </button>

            {previewEmpty && artworks.length > 0 && (
              <button
                type="button"
                onClick={() => setPreviewEmpty(false)}
                className="mt-2.5 w-full min-h-[38px] rounded-xl bg-[#FAF6EE] border border-[#E5E0D5] px-4 py-2 text-xs font-medium text-[#1D4339] cursor-pointer"
              >
                Show saved ({artworks.length})
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {visibleArtworks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectArtwork(item)}
                  className="group rounded-2xl bg-white border border-[#EDE7DA] hover:border-[#BA3B6B]/50 p-2.5 text-center transition-all duration-150 active:scale-[0.97] cursor-pointer flex flex-col items-center shadow-[0_1px_4px_rgba(29,67,57,0.03)]"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#FAF6EE]">
                    <ArtworkVisual
                      imageUrl={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="mt-2 text-[12px] font-medium text-[#4E5650] line-clamp-1">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-5 text-center text-[11.5px] text-[#6E7771]">
              Small studies, steady growth.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
