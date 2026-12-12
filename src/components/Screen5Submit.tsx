import React, { useRef, useState } from 'react';
import { ArrowLeft, ImagePlus, Star, Upload } from 'lucide-react';
import { ActiveChallengeState } from '../types';
import { formatDuration } from '../utils/share';
import { readAndCompressImage } from '../utils/storage';

interface Screen5SubmitProps {
  activeChallenge: ActiveChallengeState;
  onBack: () => void;
  onSubmitArtwork: (payload: {
    title: string;
    imageUrl: string;
    rating: number;
    reflection: string;
  }) => { error?: string } | void;
}

export const Screen5Submit: React.FC<Screen5SubmitProps> = ({
  activeChallenge,
  onBack,
  onSubmitArtwork,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [title, setTitle] = useState<string>(activeChallenge.prompt.subject.title);
  const [rating, setRating] = useState<number>(4);
  const [reflection, setReflection] = useState<string>('');
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [isReadingFile, setIsReadingFile] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const elapsedSeconds = Math.max(
    60,
    activeChallenge.totalSeconds - activeChallenge.remainingSeconds
  );

  const processFile = async (file: File) => {
    setErrorDetail(null);
    setIsReadingFile(true);
    try {
      const dataUrl = await readAndCompressImage(file);
      setImageUrl(dataUrl);
      setFileName(file.name);
    } catch {
      setImageUrl('');
      setFileName('');
      setErrorDetail('Check your file format and try again.');
    } finally {
      setIsReadingFile(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const attemptSubmit = () => {
    if (!imageUrl) {
      setErrorDetail('Select your completed artwork and try again.');
      return;
    }
    if (!title.trim()) {
      setErrorDetail('Add a study title and try again.');
      return;
    }
    setErrorDetail(null);
    const result = onSubmitArtwork({
      title: title.trim(),
      imageUrl,
      rating,
      reflection: reflection.trim(),
    });
    if (result && result.error) {
      setErrorDetail('Check your connection and try again.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (errorDetail && !imageUrl) {
      setErrorDetail(null);
      fileInputRef.current?.click();
      return;
    }
    attemptSubmit();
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

      <form
        onSubmit={handleSubmit}
        className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-3 space-y-3"
      >
        <div>
          <h2 className="font-display text-[21px] font-bold text-[#1D4339] leading-tight">
            Your finished work
          </h2>
          <p className="mt-0.5 text-[12px] text-[#6E7771]">
            {activeChallenge.prompt.theme} · {activeChallenge.prompt.tool.name.toLowerCase()}
          </p>
        </div>

        {/* Upload failed Error Banner matching "Submission · Upload failed" Figma screen */}
        {errorDetail && (
          <div
            role="alert"
            className="rounded-xl bg-[#F8E3EC] border border-[#F0D2DF] px-3.5 py-2.5 flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-6 w-6 shrink-0 rounded-full bg-[#9F2852] text-white flex items-center justify-center text-xs font-bold"
            >
              !
            </span>
            <div className="min-w-0">
              <div className="text-[12.5px] font-bold text-[#9F2852] leading-tight">
                Upload failed
              </div>
              <div className="text-[11.5px] text-[#4E4347] leading-snug mt-0.5">
                {errorDetail}
              </div>
            </div>
          </div>
        )}

        {/* White Container Card */}
        <div className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-3.5">
          {/* Real File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Real Artwork Upload Zone */}
          {imageUrl ? (
            <div className="flex flex-col items-center">
              <div className="relative w-[168px] h-[168px] rounded-2xl overflow-hidden border border-[#EDE7DA] bg-[#FAF6EE]">
                <img
                  src={imageUrl}
                  alt={title || 'Uploaded artwork'}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 border border-[#E5E0D5] hover:border-[#BA3B6B] px-2.5 py-1 text-[10.5px] font-semibold text-[#1D4339] shadow-xs flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                >
                  <Upload className="h-3 w-3 text-[#BA3B6B]" />
                  <span>Replace image</span>
                </button>
              </div>
              {fileName && (
                <span className="mt-1.5 text-[10.5px] text-[#6E7771] max-w-[220px] truncate">
                  {fileName}
                </span>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`w-full rounded-2xl border-2 border-dashed px-4 py-6 flex flex-col items-center justify-center text-center transition-all duration-150 active:scale-[0.99] cursor-pointer ${
                isDragging
                  ? 'border-[#BA3B6B] bg-[#F8E3EC]/45'
                  : 'border-[#D9D1C2] bg-[#FAF6EE] hover:border-[#BA3B6B]/60'
              }`}
            >
              <div className="h-11 w-11 rounded-full bg-[#F8E3EC] flex items-center justify-center text-[#BA3B6B] mb-2">
                <ImagePlus className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-[#1D4339]">
                {isReadingFile ? 'Reading artwork...' : 'Upload your completed work'}
              </span>
              <span className="mt-1 text-[11px] text-[#6E7771]">
                Tap to choose or drop PNG, JPG, WebP
              </span>
            </button>
          )}

          {/* 1-5 Berry Star Difficulty Rating */}
          <div className="flex items-center justify-center gap-3.5 pt-0.5">
            {[1, 2, 3, 4, 5].map((value) => {
              const filled = value <= rating;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  aria-label={`Rate difficulty ${value} out of 5`}
                  className="p-0.5 transition-transform active:scale-90 cursor-pointer"
                >
                  <Star
                    className={`h-4 w-4 ${
                      filled ? 'fill-[#BA3B6B] text-[#BA3B6B]' : 'text-[#BA3B6B]'
                    }`}
                    strokeWidth={1.75}
                  />
                </button>
              );
            })}
          </div>

          {/* Artwork Title Input */}
          <div>
            <label htmlFor="artwork-title" className="block text-[11px] font-medium text-[#6E7771] mb-1">
              Study title
            </label>
            <input
              id="artwork-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={48}
              placeholder="Give your study a title"
              className="w-full rounded-xl bg-[#FAF6EE] border border-[#E5E0D5] px-3 py-2 text-xs font-semibold text-[#1D4339] focus:outline-none focus:border-[#BA3B6B] transition-colors"
            />
          </div>

          {/* Time spent row */}
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#6E7771]">Time spent</span>
            <span className="rounded-full bg-[#DCECE4] px-5 py-1 font-mono-tabular text-xs font-semibold text-[#1D4339]">
              {formatDuration(elapsedSeconds)}
            </span>
          </div>

          {/* Notes Box */}
          <div className="rounded-xl border border-[#E5E0D5] p-3">
            <label htmlFor="artwork-notes" className="block text-[13px] font-bold text-[#1D4339] mb-1">
              Notes
            </label>
            <textarea
              id="artwork-notes"
              rows={2}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              maxLength={200}
              placeholder="What did you discover while drawing? Leave a little reflection for your future self."
              className="w-full bg-transparent text-[11.5px] leading-relaxed text-[#4E5650] placeholder:text-[#868E88] focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Submit / Try again Berry Button */}
        <button
          type="submit"
          disabled={isReadingFile}
          className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
        >
          {errorDetail ? 'Try again' : 'Upload artwork'}
        </button>
      </form>
    </div>
  );
};
