import React from 'react';
import { LogOut, Shield, UserPlus } from 'lucide-react';
import { NavTab, UserProfile } from '../types/crypto';
import { BitcoinLogoCoin } from './Graphics';

interface NavbarProps {
  onSelectTab: (tab: NavTab) => void;
  user: UserProfile | null;
  isAdmin: boolean;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectTab,
  user,
  isAdmin,
  onOpenAuth,
  onOpenAdmin,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-amber-400/30 bg-[#07041c]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-2.5">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg shrink-0 cursor-pointer"
        >
          <BitcoinLogoCoin className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_0_14px_rgba(251,191,36,0.7)]" />
          <div className="leading-tight">
            <div className="font-display text-base sm:text-[21px] font-extrabold tracking-tight whitespace-nowrap">
              <span className="text-white">BitCoin </span>
              <span className="text-gold-shimmer">Pro</span>
            </div>
            <div className="text-[10px] sm:text-[11px] font-medium tracking-wide text-amber-200/85 whitespace-nowrap">
              Invest &bull; Trade &bull; Earn
            </div>
          </div>
        </button>

        {/* Auth / User Balance / Admin Quick Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            title={isAdmin ? 'Open Admin Panel' : 'Admin Login'}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 sm:px-3 text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              isAdmin
                ? 'border-amber-300 bg-amber-400/20 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.3)]'
                : 'border-purple-400/45 bg-[#120b34]/90 text-purple-200 hover:border-amber-400/60 hover:text-amber-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
            <span className="hidden xs:inline sm:inline">{isAdmin ? 'Admin Panel' : 'Admin'}</span>
          </button>

          {user ? (
            <>
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="flex items-center gap-1.5 sm:gap-2 rounded-lg border border-amber-400/60 bg-amber-400/15 px-2.5 py-1.5 sm:px-3 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-400/25 transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[78px] sm:max-w-none truncate">{user.name}</span>
                <span className="text-white/40">|</span>
                <span className="text-emerald-300 font-mono">
                  ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="flex items-center gap-1 rounded-lg border border-amber-400/40 bg-[#120b34] px-2 py-1.5 sm:px-3 text-xs sm:text-sm font-medium text-slate-200 hover:bg-purple-900/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="rounded-lg border border-amber-400/50 bg-[#110a33]/90 px-2.5 py-1.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-amber-100 hover:border-amber-300 hover:bg-amber-400/15 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="gold-cta-btn flex items-center gap-1 rounded-lg px-2.5 py-1.5 sm:px-3.5 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Register</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
