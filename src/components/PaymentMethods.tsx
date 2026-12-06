import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PaymentMethodId } from '../types/crypto';
import {
  BankPaymentBrandMark,
  BinanceBrandMark,
  BkashBrandMark,
  RedTopBrandMark,
} from './Graphics';

interface PaymentMethodsProps {
  onSelectMethod: (methodId: PaymentMethodId) => void;
}

export const PaymentMethods: React.FC<PaymentMethodsProps> = ({ onSelectMethod }) => {
  return (
    <section className="py-3 sm:py-4">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6">
        <div className="neon-panel-wide rounded-xl sm:rounded-2xl p-3.5 sm:px-7 sm:py-5">
          {/* Header Row */}
          <div className="flex flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/50 text-amber-300 shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-xl font-bold text-gold-shimmer leading-tight">
                  Deposit &amp; Withdraw Methods
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-300">
                  Instant local &amp; global payouts
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectMethod('binance')}
              className="rounded-lg border border-amber-400/55 bg-amber-400/15 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold text-amber-200 hover:bg-amber-400/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Deposit / Withdraw
            </button>
          </div>

          {/* 2x2 Mobile / 4-col Desktop Grid */}
          <div className="mt-3 sm:mt-5 grid grid-cols-2 lg:grid-cols-4 items-center gap-1.5 sm:gap-0 lg:divide-x divide-amber-400/35">
            <button
              type="button"
              onClick={() => onSelectMethod('bkash')}
              className="flex items-center justify-center py-2.5 px-2 sm:py-3.5 sm:px-4 rounded-lg lg:rounded-none bg-white/[0.03] lg:bg-transparent hover:bg-amber-400/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <BkashBrandMark />
            </button>

            <button
              type="button"
              onClick={() => onSelectMethod('binance')}
              className="flex items-center justify-center py-2.5 px-2 sm:py-3.5 sm:px-4 rounded-lg lg:rounded-none bg-white/[0.03] lg:bg-transparent hover:bg-amber-400/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <BinanceBrandMark />
            </button>

            <button
              type="button"
              onClick={() => onSelectMethod('redtop')}
              className="flex items-center justify-center py-2.5 px-2 sm:py-3.5 sm:px-4 rounded-lg lg:rounded-none bg-white/[0.03] lg:bg-transparent hover:bg-amber-400/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <RedTopBrandMark />
            </button>

            <button
              type="button"
              onClick={() => onSelectMethod('bank')}
              className="flex items-center justify-center py-2.5 px-2 sm:py-3.5 sm:px-4 rounded-lg lg:rounded-none bg-white/[0.03] lg:bg-transparent hover:bg-amber-400/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <BankPaymentBrandMark />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
