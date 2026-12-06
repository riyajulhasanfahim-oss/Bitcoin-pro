import React from 'react';
import {
  ArrowLeftRight,
  Home,
  LayoutGrid,
  User,
} from 'lucide-react';
import { NavTab } from '../types/crypto';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const BOTTOM_ITEMS: {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'transaction', label: 'History', icon: ArrowLeftRight },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-amber-400/40 bg-[#07041c]/95 backdrop-blur-lg shadow-[0_-6px_28px_rgba(6,3,24,0.85)]"
    >
      <div className="mx-auto grid max-w-[640px] grid-cols-4 items-center px-2 py-1 sm:px-4 sm:py-1.5">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 px-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                isActive ? 'text-amber-300' : 'text-slate-300 hover:text-amber-200'
              }`}
            >
              {isActive && (
                <span className="absolute -top-1 h-0.5 w-7 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-[0_0_8px_rgba(253,224,71,0.9)]" />
              )}
              <span
                className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.65)]'
                    : 'bg-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-tight whitespace-nowrap leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
