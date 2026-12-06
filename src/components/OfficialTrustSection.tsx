import React from 'react';
import { Award, CheckCircle2, FileCheck2, Lock, ShieldCheck } from 'lucide-react';
import { NavTab } from '../types/crypto';
import { BitcoinLogoCoin } from './Graphics';

interface OfficialTrustSectionProps {
  onSelectTab: (tab: NavTab) => void;
}

export const OfficialTrustSection: React.FC<OfficialTrustSectionProps> = ({ onSelectTab }) => {
  return (
    <section className="py-3 pb-6 sm:py-4 sm:pb-8">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6 space-y-3 sm:space-y-4">
        {/* Official Security & Institutional Trust Grid */}
        <div className="neon-panel-wide rounded-xl sm:rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-amber-400/20">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/55 text-amber-300 shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold text-gold-shimmer leading-tight">
                  Official Security &amp; Regulatory Assurance
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-300">
                  Protected Custody &bull; Audited Payout Ledger &bull; Verified Settlement Rails
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-emerald-400/45 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>SSL &amp; Vault Protected</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-xl border border-amber-400/25 bg-[#080420]/75 p-3.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200">
                <Lock className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Multi-Sig Cold Storage</span>
              </div>
              <p className="mt-1.5 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                95% of reserve assets are safeguarded in offline multi-signature vaults with 256-bit TLS encryption.
              </p>
            </div>

            <div className="rounded-xl border border-amber-400/25 bg-[#080420]/75 p-3.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200">
                <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verifiable Payout Ledger</span>
              </div>
              <p className="mt-1.5 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                Every deposit, daily yield credit, and withdrawal generates a permanent reference ID in your History tab.
              </p>
            </div>

            <div className="rounded-xl border border-amber-400/25 bg-[#080420]/75 p-3.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200">
                <Award className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Official 24/7 Support Desk</span>
              </div>
              <p className="mt-1.5 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                Direct settlement monitoring for bKash, Binance Pay, RedTop, and Bank Transfers around the clock.
              </p>
            </div>
          </div>

          {/* Official Bottom Legal & Brand Certification Strip */}
          <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-300">
            <div className="flex items-center gap-2">
              <BitcoinLogoCoin className="w-4 h-4 shrink-0" />
              <span>
                &copy; 2026 <strong className="text-amber-300">BitCoin Pro Ltd.</strong> Official Investment &amp; Trading Platform
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <button
                type="button"
                onClick={() => onSelectTab('faq')}
                className="hover:text-amber-300 transition-colors cursor-pointer"
              >
                Terms &amp; Compliance
              </button>
              <span>&middot;</span>
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="hover:text-amber-300 transition-colors cursor-pointer"
              >
                Account Verification
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
