import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INVESTMENT_PLANS } from '../data/mockData';
import { InvestmentPlan } from '../types/crypto';
import { CoinStackIllustration, SparklingBitcoinCenterpiece } from './Graphics';

interface InvestmentPlansProps {
  plans?: InvestmentPlan[];
  onSelectPlan: (plan: InvestmentPlan) => void;
  btcPrice: number;
  changePct: number;
}

export const InvestmentPlans: React.FC<InvestmentPlansProps> = ({
  plans = INVESTMENT_PLANS,
  onSelectPlan,
  btcPrice,
  changePct,
}) => {
  return (
    <section id="plans-section" className="relative pb-7 sm:pb-10 pt-2 sm:pt-4">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6">
        {/* 24K Golden Bitcoin Centerpiece with Live Trading Stage */}
        <SparklingBitcoinCenterpiece btcPrice={btcPrice} changePct={changePct} />

        {/* Compact 2-Column Mobile Grid / 5-Column Desktop Grid */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-stretch">
          {plans.map((plan) => {
            const cardGlowClass =
              plan.theme === 'gold'
                ? 'neon-card-gold col-span-2 sm:col-span-1 lg:-translate-y-2'
                : plan.theme === 'purple'
                  ? 'neon-card-purple'
                  : 'neon-card-blue';

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col items-center rounded-xl sm:rounded-2xl px-2.5 pb-3.5 pt-7 sm:px-4 sm:pb-5 sm:pt-9 text-center transition-transform duration-200 hover:-translate-y-1 ${cardGlowClass}`}
              >
                {/* Stacked Coins Peeking Above Card */}
                <div className="-mt-11 sm:-mt-14 mb-1 pointer-events-none select-none">
                  <CoinStackIllustration
                    withCrown={plan.isPopular}
                    className={plan.isPopular ? 'w-24 h-12 sm:w-28 sm:h-14' : 'w-16 h-9 sm:w-24 sm:h-12'}
                  />
                </div>

                {/* Most Popular Ribbon */}
                {plan.isPopular && (
                  <div className="mb-1.5 -mt-2 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-amber-500 via-yellow-200 to-amber-500 px-3 py-0.5 text-[10px] sm:text-xs font-extrabold tracking-wide text-slate-950 shadow-[0_0_14px_rgba(253,224,71,0.85)]">
                    Most Popular
                  </div>
                )}

                {/* Invest Pill */}
                <div className="mt-0.5 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 via-yellow-300 to-amber-500 px-3 py-0.5 sm:px-4 sm:py-1 text-xs sm:text-sm font-extrabold text-slate-950 shadow-md whitespace-nowrap">
                  Invest ${plan.investAmount.toLocaleString('en-US')}
                </div>

                {/* Get Return */}
                <div className="mt-2.5 sm:mt-3.5 font-display text-base sm:text-[21px] font-extrabold text-white tabular-nums">
                  Get{' '}
                  <span className="text-gold-shimmer">
                    ${plan.returnAmount.toLocaleString('en-US')}
                  </span>
                </div>

                {/* Daily Profit */}
                <div className="mt-1.5 sm:mt-2.5 flex-1">
                  <div className="text-[11px] sm:text-xs font-semibold text-amber-100/80">
                    Daily Profit
                  </div>
                  <div className="mt-0.5 font-display text-lg sm:text-[25px] font-extrabold text-gold-shimmer tabular-nums">
                    ${plan.dailyProfit.toLocaleString('en-US')}
                  </div>
                </div>

                {/* Invest Now CTA */}
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className="gold-cta-btn mt-3 sm:mt-4 inline-flex w-full items-center justify-center gap-1 rounded-full px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Invest Now</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
