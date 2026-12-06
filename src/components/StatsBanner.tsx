import React from 'react';
import { ArrowRight, Headset, Rocket, Trophy, Users, Zap } from 'lucide-react';

interface StatsBannerProps {
  onJoinNow: () => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ onJoinNow }) => {
  return (
    <section className="py-3 sm:py-4">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6">
        <div className="neon-panel-wide rounded-xl sm:rounded-2xl px-4 py-4 sm:px-8 sm:py-6 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 w-full lg:flex-1">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/60 text-amber-300 shrink-0 shadow-[0_0_12px_rgba(251,191,36,0.3)]">
                <Users className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-extrabold text-gold-shimmer tabular-nums leading-none">
                  10K+
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-300">Happy Investors</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/60 text-amber-300 shrink-0 shadow-[0_0_12px_rgba(251,191,36,0.3)]">
                <Trophy className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-extrabold text-gold-shimmer tabular-nums leading-none">
                  $2M+
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-300">Total Investment</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/60 text-amber-300 shrink-0 shadow-[0_0_12px_rgba(251,191,36,0.3)]">
                <Zap className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-extrabold text-gold-shimmer tabular-nums leading-none">
                  99.9%
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-300">Success Rate</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/60 text-amber-300 shrink-0 shadow-[0_0_12px_rgba(251,191,36,0.3)]">
                <Headset className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="font-display text-lg sm:text-2xl font-extrabold text-gold-shimmer tabular-nums leading-none">
                  24/7
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-300">Support</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onJoinNow}
            className="gold-cta-btn w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 sm:px-7 sm:py-3.5 text-sm sm:text-base font-extrabold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Join Now</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </section>
  );
};
