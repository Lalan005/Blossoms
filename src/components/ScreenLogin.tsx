import React, { useState } from 'react';
import { AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { BotanicalBloomSvg } from './BotanicalBloomSvg';

interface ScreenLoginProps {
  onLogin: (email: string, password: string) => { error?: string };
  onRegister: (name: string, email: string, password: string) => { error?: string };
  onGuestContinue: () => void;
}

export const ScreenLogin: React.FC<ScreenLoginProps> = ({
  onLogin,
  onRegister,
  onGuestContinue,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result =
      mode === 'signup'
        ? onRegister(name, email, password)
        : onLogin(email, password);
    if (result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar px-5 pt-6 pb-6">
      {/* Brand Mark */}
      <div className="flex flex-col items-center text-center pt-2 pb-4">
        <div className="h-[88px] w-[88px] rounded-full bg-white border border-[#E5E0D5] p-2.5 flex items-center justify-center shadow-xs mb-3">
          <BotanicalBloomSvg className="w-full h-full" />
        </div>
        <h1 className="font-display italic font-bold text-[28px] text-[#1D4339] leading-none">
          Blossoms
        </h1>
        <p className="mt-1.5 text-xs text-[#6E7771]">
          A quiet studio for daily creative practice
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white border border-[#E5E0D5] p-1 mb-4">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setErrorMsg(null);
          }}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            mode === 'login'
              ? 'bg-[#DCECE4] text-[#1D4339]'
              : 'text-[#6E7771] hover:text-[#1D4339]'
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('signup');
            setErrorMsg(null);
          }}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            mode === 'signup'
              ? 'bg-[#DCECE4] text-[#1D4339]'
              : 'text-[#6E7771] hover:text-[#1D4339]'
          }`}
        >
          Create account
        </button>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-3"
      >
        {mode === 'signup' && (
          <div>
            <label htmlFor="auth-name" className="block text-xs font-semibold text-[#1D4339] mb-1">
              Artist name
            </label>
            <input
              id="auth-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya Lin"
              autoComplete="name"
              className="w-full min-h-[42px] rounded-xl bg-[#FAF6EE] border border-[#E5E0D5] px-3.5 py-2 text-sm text-[#1D4339] placeholder:text-[#969E98] focus:outline-none focus:border-[#BA3B6B] transition-colors"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-xs font-semibold text-[#1D4339] mb-1">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@studio.art"
            autoComplete="email"
            className="w-full min-h-[42px] rounded-xl bg-[#FAF6EE] border border-[#E5E0D5] px-3.5 py-2 text-sm text-[#1D4339] placeholder:text-[#969E98] focus:outline-none focus:border-[#BA3B6B] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs font-semibold text-[#1D4339] mb-1">
            Password
          </label>
          <div className="relative">
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 4 characters"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              className="w-full min-h-[42px] rounded-xl bg-[#FAF6EE] border border-[#E5E0D5] pl-3.5 pr-10 py-2 text-sm text-[#1D4339] placeholder:text-[#969E98] focus:outline-none focus:border-[#BA3B6B] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#6E7771] hover:text-[#1D4339] cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl bg-[#FDECEF] border border-[#BA3B6B]/30 px-3 py-2 flex items-start gap-2 text-xs text-[#9B2954]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full min-h-[46px] rounded-xl bg-[#BA3B6B] hover:bg-[#A6305D] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98] cursor-pointer"
        >
          <span>{mode === 'signup' ? 'Create studio account' : 'Sign in'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {/* Quick Start New Studio Option */}
      <div className="mt-4 text-center space-y-2">
        <button
          type="button"
          onClick={onGuestContinue}
          className="w-full min-h-[42px] rounded-xl bg-[#DCECE4] hover:bg-[#CFE3D9] px-4 py-2 text-xs font-semibold text-[#1D4339] transition-all active:scale-[0.98] cursor-pointer"
        >
          Start as new guest artist
        </button>
        <p className="text-[11px] text-[#6E7771]">
          New accounts begin with an empty gallery ready for your first study.
        </p>
      </div>
    </div>
  );
};
