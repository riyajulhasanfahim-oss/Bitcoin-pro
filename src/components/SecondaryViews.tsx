import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Coins,
  CreditCard,
  Edit3,
  Globe,
  HelpCircle,
  Mail,
  MessageSquare,
  Phone,
  PlusCircle,
  Save,
  ShieldCheck,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import { FAQ_ITEMS, PAYMENT_METHODS } from '../data/mockData';
import {
  ActiveInvestment,
  PaymentMethodId,
  TransactionRecord,
  UserProfile,
} from '../types/crypto';

interface DashboardViewProps {
  user: UserProfile | null;
  investments: ActiveInvestment[];
  onOpenDepositWithdraw: (mode: 'deposit' | 'withdraw', method?: PaymentMethodId) => void;
  onClaimProfit: (investmentId: string) => void;
  onGoToPlans: () => void;
  onOpenAuth: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  investments,
  onOpenDepositWithdraw,
  onClaimProfit,
  onGoToPlans,
  onOpenAuth,
}) => {
  const totalInvested = investments.reduce((acc, i) => acc + i.investedAmount, 0);
  const dailyYield = investments.reduce((acc, i) => acc + i.dailyProfit, 0);
  const totalEarned = investments.reduce((acc, i) => acc + i.earnedSoFar, 0);
  const balance = user ? user.balance : 1250;

  return (
    <section className="py-5 sm:py-8 min-h-[70vh]">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6 space-y-5 sm:space-y-7">
        {/* Top Banner */}
        <div className="neon-panel-wide rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="font-display text-xl sm:text-3xl font-extrabold text-gold-shimmer">
              {user ? `Welcome back, ${user.name}` : 'Investor Portfolio Overview'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Track your active Bitcoin plans, claim daily returns, and manage withdrawals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {!user && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="rounded-lg border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-100 hover:bg-amber-400/25 transition-colors cursor-pointer"
              >
                Sign In to Sync
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenDepositWithdraw('deposit', 'binance')}
              className="gold-cta-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Deposit</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDepositWithdraw('withdraw', 'bkash')}
              className="purple-cta-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white cursor-pointer"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Withdraw</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <div className="neon-card-blue rounded-xl sm:rounded-2xl p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-slate-300 text-[11px] sm:text-xs font-semibold">
              <span>Balance</span>
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-xl sm:text-3xl font-extrabold text-white tabular-nums">
              ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>

          <div className="neon-card-purple rounded-xl sm:rounded-2xl p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-slate-300 text-[11px] sm:text-xs font-semibold">
              <span>Active Invested</span>
              <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-xl sm:text-3xl font-extrabold text-white tabular-nums">
              ${totalInvested.toLocaleString('en-US')}
            </div>
          </div>

          <div className="neon-card-gold rounded-xl sm:rounded-2xl p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-slate-200 text-[11px] sm:text-xs font-semibold">
              <span>Daily Profit</span>
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-xl sm:text-3xl font-extrabold text-gold-shimmer tabular-nums">
              +${dailyYield.toLocaleString('en-US')}/d
            </div>
          </div>

          <div className="neon-card-blue rounded-xl sm:rounded-2xl p-3.5 sm:p-5">
            <div className="flex items-center justify-between text-slate-300 text-[11px] sm:text-xs font-semibold">
              <span>Total Earned</span>
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
            </div>
            <div className="mt-1.5 font-display text-xl sm:text-3xl font-extrabold text-emerald-400 tabular-nums">
              +${totalEarned.toLocaleString('en-US')}
            </div>
          </div>
        </div>

        {/* Active Plans Table */}
        <div className="neon-panel-wide rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <h2 className="font-display text-xl font-bold text-white">Active Investment Plans</h2>
            <button
              type="button"
              onClick={onGoToPlans}
              className="self-start sm:self-auto text-sm font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              + Add Another Plan
            </button>
          </div>

          {investments.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-slate-300">No active plans yet. Start earning daily Bitcoin profits today.</p>
              <button
                type="button"
                onClick={onGoToPlans}
                className="gold-cta-btn rounded-full px-6 py-2.5 text-sm font-extrabold cursor-pointer"
              >
                Explore Investment Plans
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {investments.map((inv) => (
                <div
                  key={inv.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-purple-500/30 bg-[#080420]/90 p-4"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold text-white">{inv.planLabel}</span>
                      <span className="text-xs font-semibold text-emerald-400">{inv.status}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-300 tabular-nums">
                      Invested: <strong className="text-white">${inv.investedAmount.toLocaleString('en-US')}</strong>
                      {' · '}
                      Target Return: <strong className="text-amber-300">${inv.targetReturn.toLocaleString('en-US')}</strong>
                      {' · '}
                      Daily Yield: <strong className="text-emerald-400">+${inv.dailyProfit.toLocaleString('en-US')}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right tabular-nums">
                      <div className="text-xs text-slate-400">Earned So Far</div>
                      <div className="font-mono text-base font-bold text-emerald-400">
                        +${inv.earnedSoFar.toLocaleString('en-US')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onClaimProfit(inv.id)}
                      className="gold-cta-btn rounded-full px-4 py-2 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      Claim Daily +${inv.dailyProfit.toLocaleString('en-US')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface TransactionViewProps {
  transactions: TransactionRecord[];
  onOpenDepositWithdraw: (mode: 'deposit' | 'withdraw') => void;
}

export const TransactionView: React.FC<TransactionViewProps> = ({
  transactions,
  onOpenDepositWithdraw,
}) => {
  const [filter, setFilter] = useState<'All' | 'Deposit' | 'Withdrawal' | 'Daily Profit' | 'Investment'>('All');

  const filtered =
    filter === 'All' ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <section className="py-10 min-h-[70vh]">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 space-y-6">
        <div className="neon-panel-wide rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Transaction Ledger
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Real-time history of all deposits, plan activations, daily profits, and withdrawals.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenDepositWithdraw('deposit')}
              className="gold-cta-btn rounded-full px-5 py-2.5 text-sm font-extrabold cursor-pointer"
            >
              New Deposit
            </button>
            <button
              type="button"
              onClick={() => onOpenDepositWithdraw('withdraw')}
              className="purple-cta-btn rounded-full px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Withdraw
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Deposit', 'Investment', 'Daily Profit', 'Withdrawal'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab
                  ? 'purple-cta-btn text-white'
                  : 'border border-purple-500/35 bg-[#100830] text-slate-300 hover:bg-purple-900/40'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="neon-panel-wide rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#080420] text-xs font-semibold text-slate-300">
                <tr>
                  <th className="px-5 py-4">Transaction ID</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Method / Plan</th>
                  <th className="px-5 py-4">Reference</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4 text-right">Amount</th>
                  <th className="px-5 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 tabular-nums">
                {filtered.map((tx) => {
                  const isPositive = tx.type === 'Deposit' || tx.type === 'Daily Profit';
                  return (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-5 py-4 font-mono text-xs text-slate-200">{tx.id}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                          {isPositive ? (
                            <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4 text-amber-300" />
                          )}
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-200">{tx.method}</td>
                      <td className="px-5 py-4 font-mono text-xs text-slate-400">{tx.reference}</td>
                      <td className="px-5 py-4 text-xs text-slate-300">{tx.date}</td>
                      <td
                        className={`px-5 py-4 text-right font-mono font-bold ${
                          isPositive ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {isPositive ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span
                          className={`text-xs font-semibold ${
                            tx.status === 'Completed' ? 'text-emerald-400' : 'text-amber-300'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FaqViewProps {
  onNotify: (msg: string) => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ onNotify }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onNotify(`Support ticket created for ${email}. Our 24/7 team will reply within 5 minutes.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-10 min-h-[70vh]">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* FAQ Accordion */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle className="w-7 h-7 text-amber-300" />
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Frequently Asked Questions
            </h1>
          </div>

          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="neon-panel-wide rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 24/7 Support Form */}
        <div className="lg:col-span-5 neon-card-purple rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-2">
            <MessageSquare className="w-6 h-6 text-amber-300" />
            <h2 className="font-display text-xl font-bold text-white">24/7 Live Support</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mb-5">
            Need help with a deposit, withdrawal, or VIP investment plan? Send us a message anytime.
          </p>

          <form onSubmit={handleSupportSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-purple-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-purple-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe how we can help..."
                className="w-full rounded-xl border border-purple-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="gold-cta-btn w-full rounded-full py-3 text-sm font-extrabold cursor-pointer"
            >
              Send Support Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

interface ProfileViewProps {
  user: UserProfile | null;
  btcPrice: number;
  investments: ActiveInvestment[];
  onUpdateProfile: (updated: UserProfile) => void;
  onOpenDepositWithdraw: (mode: 'deposit' | 'withdraw', method?: PaymentMethodId) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  btcPrice,
  investments,
  onUpdateProfile,
  onOpenDepositWithdraw,
  onOpenAuth,
}) => {
  const activeProfile: UserProfile = {
    name: user?.name || 'Demo Investor',
    email: user?.email || 'investor@bitcoinpro.io',
    balance: user ? user.balance : 1250,
    uid: user?.uid || 'BCP-849201',
    phone: user?.phone || '+880 1712-345678',
    country: user?.country || 'Bangladesh',
    joinedAt: user?.joinedAt || 'December 2026',
    preferredMethod: user?.preferredMethod || 'bkash',
    payoutAccount: user?.payoutAccount || '01712-345678',
  };

  const [isEditing, setIsEditing] = useState(false);
  const [formState, setFormState] = useState({
    name: activeProfile.name,
    email: activeProfile.email,
    phone: activeProfile.phone || '',
    country: activeProfile.country || '',
    preferredMethod: activeProfile.preferredMethod || ('bkash' as PaymentMethodId),
    payoutAccount: activeProfile.payoutAccount || '',
  });

  React.useEffect(() => {
    setFormState({
      name: activeProfile.name,
      email: activeProfile.email,
      phone: activeProfile.phone || '',
      country: activeProfile.country || '',
      preferredMethod: activeProfile.preferredMethod || 'bkash',
      payoutAccount: activeProfile.payoutAccount || '',
    });
  }, [
    activeProfile.name,
    activeProfile.email,
    activeProfile.phone,
    activeProfile.country,
    activeProfile.preferredMethod,
    activeProfile.payoutAccount,
  ]);

  const totalInvested = investments.reduce((acc, i) => acc + i.investedAmount, 0);
  const totalEarned = investments.reduce((acc, i) => acc + i.earnedSoFar, 0);
  const btcEquivalent = activeProfile.balance / Math.max(1, btcPrice);
  const initials = activeProfile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const methodLabel =
    PAYMENT_METHODS.find((m) => m.id === activeProfile.preferredMethod)?.name || 'bKash';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...activeProfile,
      name: formState.name.trim() || activeProfile.name,
      email: formState.email.trim() || activeProfile.email,
      phone: formState.phone.trim(),
      country: formState.country.trim(),
      preferredMethod: formState.preferredMethod,
      payoutAccount: formState.payoutAccount.trim(),
    });
    setIsEditing(false);
  };

  return (
    <section className="py-5 sm:py-8 min-h-[70vh]">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6 space-y-5 sm:space-y-6">
        {/* Large Prominent Golden Wallet Balance Card */}
        <div className="neon-card-gold rounded-2xl p-5 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200">
                <Wallet className="w-5 h-5 text-amber-300" />
                <span>Total Wallet Balance</span>
              </div>

              <div className="font-display text-4xl sm:text-6xl font-extrabold text-gold-shimmer tabular-nums tracking-tight leading-none">
                ${activeProfile.balance.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-mono text-amber-100/90 tabular-nums">
                <span>&approx; {btcEquivalent.toFixed(6)} BTC</span>
                <span className="text-amber-400/50">&bull;</span>
                <span className="text-emerald-300 font-semibold">
                  Invested: ${totalInvested.toLocaleString('en-US')}
                </span>
                <span className="text-amber-400/50">&bull;</span>
                <span className="text-amber-300 font-semibold">
                  Earned: +${totalEarned.toLocaleString('en-US')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onOpenDepositWithdraw('deposit', activeProfile.preferredMethod || 'binance')
                }
                className="gold-cta-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-extrabold cursor-pointer"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Deposit Funds</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenDepositWithdraw('withdraw', activeProfile.preferredMethod || 'bkash')
                }
                className="purple-cta-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold text-white cursor-pointer"
              >
                <ArrowUpRight className="w-5 h-5" />
                <span>Withdraw Balance</span>
              </button>
            </div>
          </div>
        </div>

        {/* Customer Information Card */}
        <div className="neon-panel-wide rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-amber-400/20">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-400/30 to-amber-700/30 font-display text-xl sm:text-2xl font-extrabold text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.35)] shrink-0">
                {initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                    {activeProfile.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    Verified Customer
                  </span>
                </div>
                <div className="mt-1 text-xs sm:text-sm font-mono text-amber-200/80 tabular-nums">
                  Customer ID: <strong className="text-amber-300">{activeProfile.uid}</strong>
                  {' · '}
                  Member Since: {activeProfile.joinedAt}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {!user && (
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-400/20 transition-colors cursor-pointer"
                >
                  Sign In / Register
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/55 bg-purple-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-purple-500/35 transition-colors cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-amber-300" />
                <span>{isEditing ? 'Cancel Edit' : 'Edit Information'}</span>
              </button>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">Phone Number</label>
                <input
                  type="text"
                  value={formState.phone}
                  onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">Country</label>
                <input
                  type="text"
                  value={formState.country}
                  onChange={(e) => setFormState((s) => ({ ...s, country: e.target.value }))}
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">
                  Preferred Payout Method
                </label>
                <select
                  value={formState.preferredMethod}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      preferredMethod: e.target.value as PaymentMethodId,
                    }))
                  }
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm.id} value={pm.id}>
                      {pm.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-100 mb-1.5">
                  Saved Payout Wallet / Account
                </label>
                <input
                  type="text"
                  value={formState.payoutAccount}
                  onChange={(e) => setFormState((s) => ({ ...s, payoutAccount: e.target.value }))}
                  className="w-full rounded-xl border border-amber-400/40 bg-[#080420] px-3.5 py-2.5 text-sm font-mono text-white focus:border-amber-300 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  className="gold-cta-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Customer Information</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <User className="w-4 h-4 text-amber-300" />
                  <span>Full Name</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  {activeProfile.name}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Email Address</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-white break-all">
                  {activeProfile.email}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Phone className="w-4 h-4 text-amber-300" />
                  <span>Phone Number</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-white font-mono tabular-nums">
                  {activeProfile.phone}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Globe className="w-4 h-4 text-amber-300" />
                  <span>Country</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  {activeProfile.country}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CreditCard className="w-4 h-4 text-amber-300" />
                  <span>Preferred Payout Method</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-amber-300">
                  {methodLabel}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080420]/75 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Wallet className="w-4 h-4 text-amber-300" />
                  <span>Payout Wallet / Account</span>
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-emerald-300 font-mono tabular-nums">
                  {activeProfile.payoutAccount}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

