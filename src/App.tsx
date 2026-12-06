/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Shield, X } from 'lucide-react';
import { AdminPanelView } from './components/AdminPanelView';
import { BottomNav } from './components/BottomNav';
import { InvestmentPlans } from './components/InvestmentPlans';
import { LiveCandlestickChart } from './components/LiveCandlestickChart';
import {
  AdminAuthModal,
  AuthModal,
  DepositWithdrawModal,
  InvestModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { OfficialTrustSection } from './components/OfficialTrustSection';
import { PaymentMethods } from './components/PaymentMethods';
import { DashboardView, FaqView, ProfileView, TransactionView } from './components/SecondaryViews';
import { TradingBackdrop } from './components/TradingBackdrop';
import {
  INITIAL_ACTIVE_INVESTMENTS,
  INITIAL_CANDLES_BY_TF,
  INITIAL_TRANSACTIONS,
  INVESTMENT_PLANS,
} from './data/mockData';
import {
  ActiveInvestment,
  AdminOverviewData,
  CandlePoint,
  InvestmentPlan,
  NavTab,
  PaymentMethodId,
  Timeframe,
  TransactionRecord,
  UserProfile,
} from './types/crypto';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [btcPrice, setBtcPrice] = useState<number>(98750.32);
  const [changePct, setChangePct] = useState<number>(2.45);
  const [candles1s, setCandles1s] = useState<CandlePoint[]>(INITIAL_CANDLES_BY_TF['1s']);

  const [plans, setPlans] = useState<InvestmentPlan[]>(INVESTMENT_PLANS);

  // Auth tokens live strictly in memory (never localStorage/sessionStorage)
  const [userToken, setUserToken] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [investments, setInvestments] = useState<ActiveInvestment[]>(INITIAL_ACTIVE_INVESTMENTS);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);

  const [adminData, setAdminData] = useState<AdminOverviewData | null>(null);
  const [adminLoading, setAdminLoading] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);
  const [showAdminAuth, setShowAdminAuth] = useState(false);

  const [dwState, setDwState] = useState<{
    isOpen: boolean;
    mode: 'deposit' | 'withdraw';
    method: PaymentMethodId;
  }>({
    isOpen: false,
    mode: 'deposit',
    method: 'binance',
  });

  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Fetch live investment plans from backend on mount
  useEffect(() => {
    let active = true;
    fetch('/api/plans')
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => {
        if (active && body && Array.isArray(body.plans)) {
          setPlans(body.plans);
        }
      })
      .catch(() => {
        // Fallback to default plans if offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Continuous 1-second live trading engine
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCandles1s((prevCandles) => {
        const prevLast = prevCandles[prevCandles.length - 1];
        const open = prevLast ? prevLast.close : 98750.32;
        const delta = (Math.random() - 0.485) * 34;
        const close = Number(Math.max(97900, Math.min(99650, open + delta)).toFixed(2));
        const high = Number((Math.max(open, close) + Math.random() * 14 + 3).toFixed(2));
        const low = Number((Math.min(open, close) - Math.random() * 14 - 3).toFixed(2));
        const volume = Math.round(14 + Math.abs(close - open) * 0.45 + Math.random() * 35);
        const nowLabel = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });

        setBtcPrice(close);
        setChangePct(Number((2.45 + ((close - 98750.32) / 98750.32) * 100).toFixed(2)));

        return [
          ...prevCandles.slice(1),
          {
            time: nowLabel,
            open,
            high,
            low,
            close,
            volume,
          },
        ];
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const candlesByTf: Record<Timeframe, CandlePoint[]> = useMemo(
    () => ({
      ...INITIAL_CANDLES_BY_TF,
      '1s': candles1s,
    }),
    [candles1s]
  );

  const syncCustomerAccount = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/user/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const body = await res.json();
      if (body.user) setUser(body.user);
      if (Array.isArray(body.investments)) setInvestments(body.investments);
      if (Array.isArray(body.transactions)) setTransactions(body.transactions);
    } catch {
      // Ignore transient network errors
    }
  }, []);

  const fetchAdminOverview = useCallback(
    async (tokenOverride?: string) => {
      const token = tokenOverride || adminToken;
      if (!token) return;
      setAdminLoading(true);
      try {
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401 || res.status === 403) {
          setAdminToken(null);
          setAdminData(null);
          setShowAdminAuth(true);
          notify('Admin session expired. Please sign in again.');
          return;
        }
        const body = await res.json();
        if (res.ok) {
          setAdminData(body);
          if (Array.isArray(body.plans)) {
            setPlans(body.plans);
          }
        }
      } catch {
        notify('Unable to load admin dashboard.');
      } finally {
        setAdminLoading(false);
      }
    },
    [adminToken, notify]
  );

  useEffect(() => {
    if (userToken && (activeTab === 'profile' || activeTab === 'dashboard' || activeTab === 'transaction')) {
      syncCustomerAccount(userToken);
    }
  }, [activeTab, userToken, syncCustomerAccount]);

  useEffect(() => {
    if (adminToken && activeTab === 'admin') {
      fetchAdminOverview(adminToken);
    }
  }, [activeTab, adminToken, fetchAdminOverview]);

  const handleSelectTab = (tab: NavTab) => {
    if (tab === 'plans') {
      setActiveTab('home');
      window.setTimeout(() => {
        document.getElementById('plans-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToPlans = () => {
    setActiveTab('home');
    window.setTimeout(() => {
      document.getElementById('plans-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenAdmin = () => {
    if (adminToken) {
      setActiveTab('admin');
      fetchAdminOverview(adminToken);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowAdminAuth(true);
    }
  };

  const handleAdminAuthenticated = (token: string) => {
    setAdminToken(token);
    setShowAdminAuth(false);
    setActiveTab('admin');
    fetchAdminOverview(token);
    notify('Admin Panel unlocked! Full platform management enabled.');
  };

  const handleCustomerAuthSuccess = async (token: string, authedUser: UserProfile) => {
    setUserToken(token);
    setUser(authedUser);
    setAuthMode(null);
    await syncCustomerAccount(token);
    notify(`Welcome, ${authedUser.name}! Signed in to your customer account.`);
  };

  const handleConfirmInvest = async (
    plan: InvestmentPlan,
    method: PaymentMethodId,
    reference: string
  ) => {
    if (userToken) {
      try {
        const res = await fetch('/api/user/invest', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({ planId: plan.id, method, reference }),
        });
        const body = await res.json();
        if (!res.ok) {
          notify(body.error || 'Investment failed.');
          return;
        }
        if (body.investment) setInvestments((prev) => [body.investment, ...prev]);
        if (body.transaction) setTransactions((prev) => [body.transaction, ...prev]);
        if (body.user) setUser(body.user);
        setSelectedPlan(null);
        notify(`${plan.label} activated! Daily profit of $${plan.dailyProfit.toLocaleString('en-US')} starts accruing immediately.`);
        return;
      } catch {
        notify('Server connection failed.');
        return;
      }
    }

    const newInv: ActiveInvestment = {
      id: `inv-${Date.now().toString().slice(-5)}`,
      planId: plan.id,
      planLabel: plan.label,
      investedAmount: plan.investAmount,
      targetReturn: plan.returnAmount,
      dailyProfit: plan.dailyProfit,
      earnedSoFar: 0,
      startedAt: 'Just now',
      method,
      status: 'Active',
    };

    const newTx: TransactionRecord = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Investment',
      amount: plan.investAmount,
      method: `${plan.label} (${method.toUpperCase()})`,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'Completed',
      reference,
    };

    setInvestments((prev) => [newInv, ...prev]);
    setTransactions((prev) => [newTx, ...prev]);
    setSelectedPlan(null);
    notify(`${plan.label} activated! Daily profit of $${plan.dailyProfit.toLocaleString('en-US')} starts accruing immediately.`);
  };

  const handleDepositWithdraw = async (
    mode: 'deposit' | 'withdraw',
    method: PaymentMethodId,
    amount: number,
    account: string
  ) => {
    const methodLabels: Record<PaymentMethodId, string> = {
      bkash: 'bKash',
      binance: 'Binance Pay',
      redtop: 'RedTop',
      bank: 'Bank Payment',
    };

    if (userToken) {
      try {
        const res = await fetch('/api/user/wallet', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({ mode, method, amount, account }),
        });
        const body = await res.json();
        if (!res.ok) {
          notify(body.error || 'Wallet operation failed.');
          return;
        }
        if (body.user) setUser(body.user);
        if (body.transaction) setTransactions((prev) => [body.transaction, ...prev]);
        setDwState((prev) => ({ ...prev, isOpen: false }));
        notify(
          mode === 'deposit'
            ? `Deposited $${amount.toLocaleString('en-US')} via ${methodLabels[method]}.`
            : `Withdrawal of $${amount.toLocaleString('en-US')} via ${methodLabels[method]} completed.`
        );
        return;
      } catch {
        notify('Server connection failed.');
        return;
      }
    }

    const currentBalance = user ? user.balance : 1250;
    const nextBalance =
      mode === 'deposit' ? currentBalance + amount : Math.max(0, currentBalance - amount);

    if (user) {
      setUser({ ...user, balance: nextBalance });
    } else {
      setUser({
        name: 'Investor',
        email: 'investor@bitcoinpro.io',
        balance: nextBalance,
      });
    }

    const newTx: TransactionRecord = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      type: mode === 'deposit' ? 'Deposit' : 'Withdrawal',
      amount,
      method: methodLabels[method],
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'Completed',
      reference: account,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setDwState((prev) => ({ ...prev, isOpen: false }));
    notify(
      mode === 'deposit'
        ? `Deposited $${amount.toLocaleString('en-US')} via ${methodLabels[method]}.`
        : `Withdrawal of $${amount.toLocaleString('en-US')} via ${methodLabels[method]} completed.`
    );
  };

  const handleClaimProfit = async (investmentId: string) => {
    if (userToken) {
      try {
        const res = await fetch('/api/user/claim-profit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({ investmentId }),
        });
        const body = await res.json();
        if (!res.ok) {
          notify(body.error || 'Could not claim daily profit.');
          return;
        }
        if (body.user) setUser(body.user);
        if (body.investment) {
          setInvestments((prev) =>
            prev.map((inv) => (inv.id === investmentId ? body.investment : inv))
          );
        }
        if (body.transaction) setTransactions((prev) => [body.transaction, ...prev]);
        notify(`Claimed +$${body.investment.dailyProfit.toLocaleString('en-US')} daily profit to your wallet!`);
        return;
      } catch {
        notify('Server connection failed.');
        return;
      }
    }

    const target = investments.find((i) => i.id === investmentId);
    if (!target) return;

    setInvestments((prev) =>
      prev.map((inv) =>
        inv.id === investmentId
          ? { ...inv, earnedSoFar: inv.earnedSoFar + inv.dailyProfit }
          : inv
      )
    );

    setUser((prev) =>
      prev
        ? { ...prev, balance: prev.balance + target.dailyProfit }
        : {
            name: 'Investor',
            email: 'investor@bitcoinpro.io',
            balance: 1250 + target.dailyProfit,
          }
    );

    const newTx: TransactionRecord = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      type: 'Daily Profit',
      amount: target.dailyProfit,
      method: target.planLabel,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'Completed',
      reference: `YLD-${target.id.toUpperCase()}`,
    };
    setTransactions((prev) => [newTx, ...prev]);
    notify(`Claimed +$${target.dailyProfit.toLocaleString('en-US')} daily profit to your wallet balance!`);
  };

  const handleUpdateProfile = async (updated: UserProfile) => {
    if (userToken) {
      try {
        const res = await fetch('/api/user/profile', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify(updated),
        });
        const body = await res.json();
        if (res.ok && body.user) {
          setUser(body.user);
          notify('Customer profile information updated.');
          return;
        }
      } catch {
        // Fall through
      }
    }
    setUser(updated);
    notify('Customer profile information updated.');
  };

  return (
    <div className="cosmic-bg relative min-h-screen flex flex-col text-white">
      <TradingBackdrop />
      <Navbar
        onSelectTab={handleSelectTab}
        user={user}
        isAdmin={Boolean(adminToken)}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onOpenAdmin={handleOpenAdmin}
        onLogout={() => {
          setUserToken(null);
          setUser(null);
          setInvestments(INITIAL_ACTIVE_INVESTMENTS);
          setTransactions(INITIAL_TRANSACTIONS);
          notify('You have been signed out.');
        }}
      />

      <main className="relative z-10 flex-1 pb-20 sm:pb-24">
        {activeTab === 'home' && (
          <>
            <InvestmentPlans
              plans={plans}
              onSelectPlan={(plan) => setSelectedPlan(plan)}
              btcPrice={btcPrice}
              changePct={changePct}
            />
            <PaymentMethods
              onSelectMethod={(method) =>
                setDwState({ isOpen: true, mode: 'deposit', method })
              }
            />
            <LiveCandlestickChart
              candlesByTf={candlesByTf}
              livePrice={btcPrice}
              changePct={changePct}
            />
            <OfficialTrustSection onSelectTab={handleSelectTab} />
          </>
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            user={user}
            investments={investments}
            onOpenDepositWithdraw={(mode, method = 'binance') =>
              setDwState({ isOpen: true, mode, method })
            }
            onClaimProfit={handleClaimProfit}
            onGoToPlans={scrollToPlans}
            onOpenAuth={() => setAuthMode('login')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            btcPrice={btcPrice}
            investments={investments}
            onUpdateProfile={handleUpdateProfile}
            onOpenDepositWithdraw={(mode, method = 'bkash') =>
              setDwState({ isOpen: true, mode, method })
            }
            onOpenAuth={(mode) => setAuthMode(mode)}
          />
        )}

        {activeTab === 'transaction' && (
          <TransactionView
            transactions={transactions}
            onOpenDepositWithdraw={(mode) =>
              setDwState({ isOpen: true, mode, method: 'binance' })
            }
          />
        )}

        {activeTab === 'faq' && <FaqView onNotify={notify} />}

        {activeTab === 'admin' && (
          adminToken ? (
            <AdminPanelView
              adminToken={adminToken}
              data={adminData}
              loading={adminLoading}
              onRefresh={() => fetchAdminOverview(adminToken)}
              onLogoutAdmin={() => {
                setAdminToken(null);
                setAdminData(null);
                setActiveTab('home');
                notify('Admin session closed.');
              }}
              onPlansUpdated={(updatedPlans) => setPlans(updatedPlans)}
              onNotify={notify}
            />
          ) : (
            <section className="mx-auto max-w-md px-4 py-12 text-center">
              <div className="rounded-3xl border border-amber-400/50 bg-[#0d0830]/95 p-6 shadow-[0_0_32px_rgba(251,191,36,0.2)]">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/50 bg-amber-400/15">
                  <Shield className="w-6 h-6 text-amber-300" />
                </div>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Admin Access Protected
                </h2>
                <p className="mt-1.5 text-xs text-slate-300">
                  Enter your Admin password to manage users, balances, transactions, and plans.
                </p>
                <button
                  type="button"
                  onClick={() => setShowAdminAuth(true)}
                  className="gold-cta-btn mt-5 w-full rounded-full py-2.5 text-sm font-extrabold cursor-pointer"
                >
                  Open Admin Login
                </button>
              </div>
            </section>
          )
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Interactive Modals */}
      <InvestModal
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onConfirmInvest={handleConfirmInvest}
      />

      <DepositWithdrawModal
        isOpen={dwState.isOpen}
        initialMode={dwState.mode}
        initialMethod={dwState.method}
        userBalance={user ? user.balance : 1250}
        onClose={() => setDwState((prev) => ({ ...prev, isOpen: false }))}
        onSubmit={handleDepositWithdraw}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(mode) => setAuthMode(mode)}
        onOpenAdminLogin={() => {
          setAuthMode(null);
          setShowAdminAuth(true);
        }}
        onAuthSuccess={handleCustomerAuthSuccess}
      />

      <AdminAuthModal
        isOpen={showAdminAuth}
        onClose={() => setShowAdminAuth(false)}
        onAdminAuthenticated={handleAdminAuthenticated}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 right-4 sm:right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-emerald-400/60 bg-[#0b0729]/95 px-4 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgba(16,185,129,0.45)] backdrop-blur-md"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
