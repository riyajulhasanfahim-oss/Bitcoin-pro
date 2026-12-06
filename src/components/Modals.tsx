import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Mail, Shield, User, X } from 'lucide-react';
import { PAYMENT_METHODS } from '../data/mockData';
import { InvestmentPlan, PaymentMethodId, UserProfile } from '../types/crypto';
import { BitcoinLogoCoin } from './Graphics';

interface InvestModalProps {
  plan: InvestmentPlan | null;
  onClose: () => void;
  onConfirmInvest: (plan: InvestmentPlan, method: PaymentMethodId, reference: string) => void;
}

export const InvestModal: React.FC<InvestModalProps> = ({
  plan,
  onClose,
  onConfirmInvest,
}) => {
  const [method, setMethod] = useState<PaymentMethodId>('binance');
  const [accountRef, setAccountRef] = useState('');

  if (!plan) return null;

  const selectedMethodInfo = PAYMENT_METHODS.find((m) => m.id === method) ?? PAYMENT_METHODS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmInvest(
      plan,
      method,
      accountRef.trim() || `${method.toUpperCase()}-${Math.floor(100000 + Math.random() * 899999)}`
    );
    setAccountRef('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-amber-400/70 bg-[#0b0628] p-6 shadow-[0_0_45px_rgba(245,158,11,0.35)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <BitcoinLogoCoin className="w-10 h-10" />
          <div>
            <h3 className="font-display text-xl font-extrabold text-white">
              Activate {plan.label}
            </h3>
            <p className="text-xs text-slate-300">
              Invest ${plan.investAmount.toLocaleString('en-US')} &rarr; Get{' '}
              <strong className="text-amber-300">${plan.returnAmount.toLocaleString('en-US')}</strong>{' '}
              (+${plan.dailyProfit.toLocaleString('en-US')}/day)
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Select Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setMethod(pm.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                    method === pm.id
                      ? 'border-amber-400 bg-amber-400/15 text-white'
                      : 'border-white/15 bg-[#120b36] text-slate-300 hover:border-purple-400/50'
                  }`}
                >
                  <div className="text-sm font-bold">{pm.name}</div>
                  <div className="text-[11px] text-slate-400">{pm.processingTime}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/35 bg-[#110a33] p-3.5 text-xs space-y-1 text-slate-200">
            <div className="font-semibold text-amber-300">{selectedMethodInfo.name} Details</div>
            <div>
              Send <strong className="text-white">${plan.investAmount.toLocaleString('en-US')}</strong> via{' '}
              {selectedMethodInfo.name} ({selectedMethodInfo.feeText})
            </div>
            <div className="text-slate-400">{selectedMethodInfo.accountHint}</div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Wallet / Transaction Reference ID
            </label>
            <input
              type="text"
              required
              value={accountRef}
              onChange={(e) => setAccountRef(e.target.value)}
              placeholder={`Enter your ${selectedMethodInfo.name} TrxID or Account`}
              className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="gold-cta-btn w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold cursor-pointer"
          >
            <span>Confirm Investment (${plan.investAmount.toLocaleString('en-US')})</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>
      </div>
    </div>
  );
};

interface DepositWithdrawModalProps {
  isOpen: boolean;
  initialMode: 'deposit' | 'withdraw';
  initialMethod: PaymentMethodId;
  userBalance: number;
  onClose: () => void;
  onSubmit: (
    mode: 'deposit' | 'withdraw',
    method: PaymentMethodId,
    amount: number,
    account: string
  ) => void;
}

export const DepositWithdrawModal: React.FC<DepositWithdrawModalProps> = ({
  isOpen,
  initialMode,
  initialMethod,
  userBalance,
  onClose,
  onSubmit,
}) => {
  const [mode, setMode] = useState<'deposit' | 'withdraw'>(initialMode);
  const [method, setMethod] = useState<PaymentMethodId>(initialMethod);
  const [amount, setAmount] = useState('100');
  const [account, setAccount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setMethod(initialMethod);
    setError('');
  }, [initialMode, initialMethod, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!Number.isFinite(num) || num < 10) {
      setError('Minimum amount is $10.');
      return;
    }
    if (mode === 'withdraw' && num > userBalance) {
      setError(`Insufficient balance ($${userBalance.toLocaleString('en-US')} available).`);
      return;
    }
    if (!account.trim()) {
      setError('Please enter your wallet or account number.');
      return;
    }
    onSubmit(mode, method, num, account.trim());
    setAccount('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-purple-400/70 bg-[#0b0628] p-6 shadow-[0_0_45px_rgba(168,85,247,0.45)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#07041c] p-1 border border-white/10 mb-5 mr-6">
          <button
            type="button"
            onClick={() => {
              setMode('deposit');
              setError('');
            }}
            className={`rounded-lg py-2 text-sm font-bold transition-colors cursor-pointer ${
              mode === 'deposit' ? 'purple-cta-btn text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Deposit
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('withdraw');
              setError('');
            }}
            className={`rounded-lg py-2 text-sm font-bold transition-colors cursor-pointer ${
              mode === 'withdraw' ? 'purple-cta-btn text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Withdraw
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Preferred Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setMethod(pm.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-all cursor-pointer ${
                    method === pm.id
                      ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                      : 'border-white/15 bg-[#120b36] text-slate-300'
                  }`}
                >
                  {pm.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5">
              <span>Amount (USD)</span>
              <span className="text-slate-400 tabular-nums">
                Balance: ${userBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <input
              type="number"
              min={10}
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] px-3.5 py-2.5 text-sm font-mono text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              {mode === 'deposit' ? 'Sender Wallet / TrxID' : 'Destination Wallet / Account'}
            </label>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder={
                PAYMENT_METHODS.find((m) => m.id === method)?.accountHint ?? 'Account ID'
              }
              className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-semibold text-rose-400">{error}</p>}

          <button
            type="submit"
            className="gold-cta-btn w-full rounded-full py-3 text-sm font-extrabold cursor-pointer"
          >
            {mode === 'deposit' ? 'Submit Instant Deposit' : 'Request Instant Withdrawal'}
          </button>
        </form>
      </div>
    </div>
  );
};

interface AuthModalProps {
  mode: 'login' | 'register' | null;
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
  onOpenAdminLogin: () => void;
  onAuthSuccess: (token: string, user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  onClose,
  onSwitchMode,
  onOpenAdminLogin,
  onAuthSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setError('');
  }, [mode]);

  if (!mode) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Authentication failed.');
        return;
      }
      onAuthSuccess(body.token, body.user);
      setName('');
      setEmail('');
      setPassword('');
    } catch {
      setError('Unable to reach server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoCustomer = async () => {
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/demo-customer', { method: 'POST' });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Demo login failed.');
        return;
      }
      onAuthSuccess(body.token, body.user);
    } catch {
      setError('Unable to reach server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-amber-400/65 bg-[#0b0628] p-6 shadow-[0_0_45px_rgba(245,158,11,0.35)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <BitcoinLogoCoin className="w-10 h-10" />
          <div>
            <h3 className="font-display text-xl font-extrabold text-white">
              {mode === 'login' ? 'Customer Account Login' : 'Create Customer Account'}
            </h3>
            <p className="text-xs text-slate-300">
              {mode === 'login'
                ? 'Sign in to your regular user wallet & daily earnings.'
                : 'Register a regular investor account in under 60 seconds.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rahman"
                  className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="investor@bitcoinpro.io"
                className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={4}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-purple-400/45 bg-[#07041c] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="gold-cta-btn w-full rounded-full py-3 text-sm font-extrabold cursor-pointer disabled:opacity-60"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login as Customer'
                : 'Register Customer Account'}
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={handleDemoCustomer}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Quick Demo Customer Login ($1,250 Wallet)</span>
          </button>
        </form>

        <div className="mt-4 flex flex-col gap-2 text-center text-xs text-slate-300">
          <div>
            {mode === 'login' ? (
              <>
                New to BitCoin Pro?{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode('register')}
                  className="font-bold text-amber-300 hover:underline cursor-pointer"
                >
                  Register now
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode('login')}
                  className="font-bold text-amber-300 hover:underline cursor-pointer"
                >
                  Login here
                </button>
              </>
            )}
          </div>
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdminLogin();
              }}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Panel Login</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminAuthenticated: (token: string) => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({
  isOpen,
  onClose,
  onAdminAuthenticated,
}) => {
  const [needsSetup, setNeedsSetup] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setPassword('');
    setConfirmPassword('');
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => setNeedsSetup(Boolean(d.needsSetup)))
      .catch(() => setNeedsSetup(false));
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (needsSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const body = await res.json();
      if (!res.ok) {
        if (body.needsSetup) setNeedsSetup(true);
        setError(body.error || 'Admin authentication failed.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onAdminAuthenticated(body.token);
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border-2 border-amber-400/80 bg-[#0b0628] p-6 shadow-[0_0_50px_rgba(251,191,36,0.45)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300 text-amber-300">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display text-xl font-extrabold text-gold-shimmer">
              {needsSetup ? 'Set Admin Password' : 'Admin Panel Login'}
            </h3>
            <p className="text-xs text-slate-300">
              {needsSetup
                ? 'First-run setup: create a secure Admin password (min 6 chars) to lock and access your Admin Panel.'
                : 'Enter your Admin password to manage all users, balances, and transactions.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-amber-100 mb-1.5">
              {needsSetup ? 'New Admin Password' : 'Admin Password'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-amber-300 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={needsSetup ? 6 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-amber-400/50 bg-[#07041c] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none"
              />
            </div>
          </div>

          {needsSetup && (
            <div>
              <label className="block text-xs font-semibold text-amber-100 mb-1.5">
                Confirm Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-amber-300 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter admin password"
                  className="w-full rounded-xl border border-amber-400/50 bg-[#07041c] pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && <p className="text-xs font-semibold text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="gold-cta-btn w-full rounded-full py-3 text-sm font-extrabold cursor-pointer disabled:opacity-60"
          >
            {loading
              ? 'Verifying...'
              : needsSetup
                ? 'Save Password & Enter Admin Panel'
                : 'Unlock Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  );
};
