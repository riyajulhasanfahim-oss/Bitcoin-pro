import React from 'react';
import { ArrowRight, Headset, ShieldCheck, Zap } from 'lucide-react';
import { BitcoinLogoCoin, HeroBitcoinStage } from './Graphics';

interface HeroSectionProps {
  btcPrice: number;
  changePct: number;
  sparkline: number[];
  onStartInvesting: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  btcPrice,
  changePct,
  sparkline,
  onStartInvesting,
}) => {
  const minVal = Math.min(...sparkline);
  const maxVal = Math.max(...sparkline);
  const range = Math.max(1, maxVal - minVal);
  const width = 220;
  const height = 64;

  const points = sparkline
    .map((val, idx) => {
      const x = (idx / Math.max(1, sparkline.length - 1)) * width;
      const y = height - 6 - ((val - minVal) / range) * (height - 14);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPath = `M 0,${height} L ${points.replace(/ /g, ' L ')} L ${width},${height} Z`;

  return (
    <section className="relative overflow-hidden pt-4 pb-6 sm:pt-10 sm:pb-12">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
          {/* Left Column: Headline, Subcopy, Trust Badges, Gold CTA */}
          <div className="lg:col-span-5 z-10 space-y-3 sm:space-y-4 text-center lg:text-left">
            <h1 className="font-display text-[30px] sm:text-5xl lg:text-[48px] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Invest in <span className="text-gold-shimmer">Bitcoin</span> &amp;{' '}
              <br className="hidden sm:inline" />
              Grow Your <span className="text-amber-300">Wealth!</span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-md text-xs sm:text-base text-slate-200 leading-relaxed">
              Deposit, Trade and Earn Daily Profit with Flexible Plans. Start Now!
            </p>

            {/* 3 Trust Features */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3.5 sm:gap-x-5 gap-y-2 pt-0.5">
              <div className="flex items-center gap-1.5 text-left">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/15 border border-amber-400/50 text-amber-300 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold leading-tight text-slate-100">
                  100% Secure
                  <br />
                  &amp; Trusted
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-left">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/15 border border-amber-400/50 text-amber-300 shrink-0">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold leading-tight text-slate-100">
                  Instant
                  <br />
                  Payout
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-left">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/15 border border-amber-400/50 text-amber-300 shrink-0">
                  <Headset className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold leading-tight text-slate-100">
                  24/7
                  <br />
                  Support
                </span>
              </div>
            </div>

            {/* Primary Gold CTA */}
            <div className="pt-1">
              <button
                type="button"
                onClick={onStartInvesting}
                className="gold-cta-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:px-7 sm:py-3.5 text-sm sm:text-base font-extrabold tracking-tight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Start Investing Now</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Right Column: 3D Bitcoin Stage + Floating Live Price Card */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0">
            <div className="w-full max-w-[330px] sm:max-w-[490px] lg:-ml-8">
              <HeroBitcoinStage />
            </div>

            {/* Floating Live Bitcoin Price Widget — Compact Horizontal on Mobile */}
            <div className="sm:absolute sm:right-0 sm:top-6 w-full max-w-[320px] sm:max-w-[250px] rounded-xl sm:rounded-2xl border border-amber-400/65 bg-[#0d072b]/90 backdrop-blur-md p-3 sm:p-3.5 shadow-[0_0_26px_rgba(251,191,36,0.35)]">
              <div className="flex sm:block items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <BitcoinLogoCoin className="w-5 h-5 shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-amber-100 whitespace-nowrap">
                      Live Bitcoin Price
                    </span>
                  </div>

                  <div className="font-display text-xl sm:text-[26px] font-extrabold tracking-tight text-white tabular-nums leading-none">
                    ${btcPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>

                  <div className="mt-1 flex items-center gap-1 text-[11px] sm:text-xs font-bold text-emerald-400 tabular-nums">
                    <span>&#9650; +{changePct.toFixed(2)}% (24h)</span>
                  </div>
                </div>

                <div className="w-24 sm:w-full sm:mt-2.5 overflow-hidden rounded-lg bg-[#07041c]/75 border border-amber-400/25 pt-1 shrink-0">
                  <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[46px] sm:h-[58px]" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="liveSparkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#liveSparkFill)" />
                    <polyline
                      fill="none"
                      stroke="#4ADE80"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points}
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
