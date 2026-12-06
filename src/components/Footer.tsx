import React from 'react';
import { NavTab } from '../types/crypto';
import { BitcoinLogoCoin } from './Graphics';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onNotify: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onNotify }) => {
  return (
    <footer className="border-t border-amber-400/25 bg-[#040212]/95">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6 py-5 sm:py-7">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <BitcoinLogoCoin className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
            <div className="leading-tight">
              <div className="font-display text-lg sm:text-xl font-extrabold">
                <span className="text-white">BitCoin </span>
                <span className="text-gold-shimmer">Pro</span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-amber-200/80">
                Invest &bull; Trade &bull; Earn
              </div>
            </div>
          </button>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-5 text-xs sm:text-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-amber-400/35">|</span>
            <button
              type="button"
              onClick={() => onSelectTab('plans')}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Plans
            </button>
            <span className="text-amber-400/35">|</span>
            <button
              type="button"
              onClick={() => onSelectTab('dashboard')}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Dashboard
            </button>
            <span className="text-amber-400/35">|</span>
            <button
              type="button"
              onClick={() => onSelectTab('faq')}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <span className="text-amber-400/35">|</span>
            <button
              type="button"
              onClick={() => onSelectTab('faq')}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-slate-300">Follow Us:</span>
            <button
              type="button"
              aria-label="Telegram"
              onClick={() => onNotify('BitCoin Pro official Telegram channel opened.')}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-sky-500 text-white hover:scale-105 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true">
                <path d="M9.99 15.17l-.39 5.47c.56 0 .8-.24 1.09-.53l2.62-2.5 5.43 3.97c1 .55 1.7.26 1.97-.92l3.57-16.73v-.01c.32-1.48-.53-2.06-1.5-1.7L1.77 10.22c-1.43.55-1.41 1.35-.24 1.71l5.38 1.68L19.4 5.75c.59-.39 1.13-.17.68.22" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="YouTube"
              onClick={() => onNotify('BitCoin Pro YouTube trading academy opened.')}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-red-600 text-white hover:scale-105 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.17V8.83L15.45 12 10 15.17z" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Facebook"
              onClick={() => onNotify('BitCoin Pro Facebook community opened.')}
              className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-blue-600 text-white hover:scale-105 transition-transform cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-300">
          <div>
            &copy; 2026 <span className="font-bold text-amber-300">BitCoin Pro</span>. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Powered by</span>
            <BitcoinLogoCoin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="font-semibold text-amber-100">Bitcoin Technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
