import React, { useState } from 'react';
import {
  CheckCircle2,
  Coins,
  DollarSign,
  Edit3,
  Layers,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sliders,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  UserX,
  XCircle,
} from 'lucide-react';
import {
  AdminOverviewData,
  AdminUserRecord,
  InvestmentPlan,
  TransactionRecord,
} from '../types/crypto';

interface AdminPanelViewProps {
  adminToken: string;
  data: AdminOverviewData | null;
  loading: boolean;
  onRefresh: () => void;
  onLogoutAdmin: () => void;
  onPlansUpdated: (plans: InvestmentPlan[]) => void;
  onNotify: (msg: string) => void;
}

type AdminSection = 'users' | 'transactions' | 'investments' | 'plans';

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  adminToken,
  data,
  loading,
  onRefresh,
  onLogoutAdmin,
  onPlansUpdated,
  onNotify,
}) => {
  const [section, setSection] = useState<AdminSection>('users');
  const [search, setSearch] = useState('');
  const [txFilter, setTxFilter] = useState<'All' | 'Processing' | 'Completed' | 'Rejected'>('All');

  // Create customer form
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    name: '',
    email: '',
    password: '',
    balance: '500',
    phone: '',
    country: 'Bangladesh',
  });

  // Balance / Edit modal state
  const [editingUser, setEditingUser] = useState<AdminUserRecord | null>(null);
  const [balanceAction, setBalanceAction] = useState<'add' | 'deduct' | 'set'>('add');
  const [balanceAmount, setBalanceAmount] = useState('100');
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editNewPassword, setEditNewPassword] = useState('');

  // Editable plans local state
  const [planEdits, setPlanEdits] = useState<
    Record<string, { investAmount: string; returnAmount: string; dailyProfit: string }>
  >({});

  React.useEffect(() => {
    if (!data?.plans) return;
    const map: Record<string, { investAmount: string; returnAmount: string; dailyProfit: string }> =
      {};
    data.plans.forEach((p) => {
      map[p.id] = {
        investAmount: String(p.investAmount),
        returnAmount: String(p.returnAmount),
        dailyProfit: String(p.dailyProfit),
      };
    });
    setPlanEdits(map);
  }, [data?.plans]);

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${adminToken}`,
  };

  const openEditUser = (u: AdminUserRecord) => {
    setEditingUser(u);
    setBalanceAction('add');
    setBalanceAmount('100');
    setEditName(u.name);
    setEditPhone(u.phone || '');
    setEditNewPassword('');
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        ...newUserForm,
        balance: Number(newUserForm.balance) || 0,
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      onNotify(body.error || 'Failed to create user.');
      return;
    }
    setShowCreateUser(false);
    setNewUserForm({ name: '', email: '', password: '', balance: '500', phone: '', country: 'Bangladesh' });
    onNotify(`Created customer ${body.user.name}.`);
    onRefresh();
  };

  const handleSaveUserEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    const res = await fetch(`/api/admin/users/${editingUser.id}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        name: editName,
        phone: editPhone,
        newPassword: editNewPassword.trim() || undefined,
      }),
    });
    if (!res.ok) {
      const body = await res.json();
      onNotify(body.error || 'Failed to update customer.');
      return;
    }
    setEditingUser(null);
    onNotify(`Updated details for ${editName}.`);
    onRefresh();
  };

  const handleApplyBalance = async () => {
    if (!editingUser) return;
    const amt = Number(balanceAmount);
    if (!Number.isFinite(amt) || amt < 0) return;
    const res = await fetch(`/api/admin/users/${editingUser.id}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        balanceAction,
        balanceAmount: amt,
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      onNotify(body.error || 'Balance update failed.');
      return;
    }
    setEditingUser(null);
    onNotify(`Wallet balance updated for ${body.user.name} ($${body.user.balance.toLocaleString('en-US')}).`);
    onRefresh();
  };

  const handleToggleStatus = async (u: AdminUserRecord) => {
    const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
    const res = await fetch(`/api/admin/users/${u.id}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      onNotify(`${u.name} is now ${nextStatus}.`);
      onRefresh();
    }
  };

  const handleDeleteUser = async (u: AdminUserRecord) => {
    const res = await fetch(`/api/admin/users/${u.id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      onNotify(`Removed customer ${u.name}.`);
      onRefresh();
    }
  };

  const handleTxStatus = async (tx: TransactionRecord, status: 'Completed' | 'Rejected') => {
    const res = await fetch(`/api/admin/transactions/${tx.id}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      onNotify(`Transaction ${tx.id} marked ${status}.`);
      onRefresh();
    }
  };

  const handleCreditProfit = async (invId: string) => {
    const res = await fetch(`/api/admin/investments/${invId}/credit`, {
      method: 'POST',
      headers: authHeaders,
    });
    if (res.ok) {
      onNotify('Daily profit credited to customer wallet.');
      onRefresh();
    }
  };

  const handleSavePlan = async (planId: string) => {
    const edit = planEdits[planId];
    if (!edit) return;
    const res = await fetch(`/api/admin/plans/${planId}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        investAmount: Number(edit.investAmount),
        returnAmount: Number(edit.returnAmount),
        dailyProfit: Number(edit.dailyProfit),
      }),
    });
    if (res.ok) {
      onNotify('Plan rates updated live across the site.');
      const plansRes = await fetch('/api/plans');
      if (plansRes.ok) {
        const pData = await plansRes.json();
        onPlansUpdated(pData.plans);
      }
      onRefresh();
    }
  };

  const filteredUsers = (data?.users ?? []).filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.uid.toLowerCase().includes(q)
    );
  });

  const filteredTxs = (data?.transactions ?? []).filter((t) =>
    txFilter === 'All' ? true : t.status === txFilter
  );

  return (
    <section className="py-5 sm:py-8 min-h-[75vh]">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6 space-y-5 sm:space-y-6">
        {/* Admin Top Header */}
        <div className="neon-card-gold rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300 text-amber-300 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-3xl font-extrabold text-gold-shimmer">
                Admin Control Center
              </h1>
              <p className="text-xs sm:text-sm text-amber-100/85">
                Manage customer accounts, wallet balances, payouts, investments, and live plan rates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-[#120b34] px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-400/15 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onLogoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-rose-200 hover:bg-rose-500/25 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Exit Admin</span>
            </button>
          </div>
        </div>

        {/* 4 Platform KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="neon-card-blue rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Total Customers</span>
              <Users className="w-4 h-4 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {data?.stats.totalUsers ?? 0}
            </div>
            <div className="text-[11px] text-emerald-400 mt-0.5 tabular-nums">
              {data?.stats.activeUsers ?? 0} Active
            </div>
          </div>

          <div className="neon-card-gold rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-amber-100">
              <span>All Wallet Balances</span>
              <DollarSign className="w-4 h-4 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-gold-shimmer tabular-nums">
              ${(data?.stats.totalWalletBalance ?? 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </div>
            <div className="text-[11px] text-amber-200/80 mt-0.5">Custody Liquidity</div>
          </div>

          <div className="neon-card-purple rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Active Invested</span>
              <Coins className="w-4 h-4 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              ${(data?.stats.totalInvested ?? 0).toLocaleString('en-US')}
            </div>
            <div className="text-[11px] text-purple-200 mt-0.5">
              {data?.investments.length ?? 0} Running Plans
            </div>
          </div>

          <div className="neon-card-blue rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Pending Approvals</span>
              <Layers className="w-4 h-4 text-amber-300" />
            </div>
            <div className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-amber-300 tabular-nums">
              {data?.stats.pendingTransactions ?? 0}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 tabular-nums">
              of {data?.stats.totalTransactions ?? 0} Transactions
            </div>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'users', label: 'Manage Users', icon: Users },
              { id: 'transactions', label: 'Transactions', icon: DollarSign },
              { id: 'investments', label: 'Investments', icon: Coins },
              { id: 'plans', label: 'Plans Config', icon: Sliders },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  section === t.id
                    ? 'gold-cta-btn'
                    : 'border border-amber-400/35 bg-[#100830] text-slate-200 hover:bg-amber-400/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. USERS MANAGEMENT */}
        {section === 'users' && (
          <div className="neon-panel-wide rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email, or UID..."
                  className="w-full rounded-xl border border-amber-400/35 bg-[#080420] pl-10 pr-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowCreateUser((prev) => !prev)}
                className="gold-cta-btn inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>{showCreateUser ? 'Close Form' : 'Add Customer'}</span>
              </button>
            </div>

            {showCreateUser && (
              <form
                onSubmit={handleCreateUser}
                className="rounded-xl border border-amber-400/45 bg-[#080420]/90 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={newUserForm.name}
                  onChange={(e) => setNewUserForm((s) => ({ ...s, name: e.target.value }))}
                  className="rounded-lg border border-white/15 bg-[#110a33] px-3 py-2 text-xs sm:text-sm text-white"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={newUserForm.email}
                  onChange={(e) => setNewUserForm((s) => ({ ...s, email: e.target.value }))}
                  className="rounded-lg border border-white/15 bg-[#110a33] px-3 py-2 text-xs sm:text-sm text-white"
                />
                <input
                  type="password"
                  required
                  minLength={4}
                  placeholder="Password (min 4)"
                  value={newUserForm.password}
                  onChange={(e) => setNewUserForm((s) => ({ ...s, password: e.target.value }))}
                  className="rounded-lg border border-white/15 bg-[#110a33] px-3 py-2 text-xs sm:text-sm text-white"
                />
                <input
                  type="number"
                  min={0}
                  placeholder="Initial Balance ($)"
                  value={newUserForm.balance}
                  onChange={(e) => setNewUserForm((s) => ({ ...s, balance: e.target.value }))}
                  className="rounded-lg border border-white/15 bg-[#110a33] px-3 py-2 text-xs sm:text-sm text-white font-mono"
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={newUserForm.phone}
                  onChange={(e) => setNewUserForm((s) => ({ ...s, phone: e.target.value }))}
                  className="rounded-lg border border-white/15 bg-[#110a33] px-3 py-2 text-xs sm:text-sm text-white"
                />
                <button
                  type="submit"
                  className="gold-cta-btn rounded-lg px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  Create Customer Account
                </button>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-white/10 text-slate-300">
                  <tr>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">UID &amp; Phone</th>
                    <th className="py-3 px-3 text-right">Wallet Balance</th>
                    <th className="py-3 px-3 text-right">Invested</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 tabular-nums">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-white/5">
                      <td className="py-3 px-3">
                        <div className="font-bold text-white">{u.name}</div>
                        <div className="text-[11px] text-slate-400">{u.email}</div>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-300">
                        <div className="text-amber-300">{u.uid}</div>
                        <div className="text-[11px] text-slate-400">{u.phone}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-gold-shimmer">
                        ${u.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-slate-200">
                        ${u.totalInvested.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`text-xs font-bold ${
                            u.status === 'Active' ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditUser(u)}
                            title="Manage Balance & Info"
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-400/15 px-2.5 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-400/25 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Manage</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(u)}
                            title={u.status === 'Active' ? 'Suspend User' : 'Activate User'}
                            className={`rounded-lg border p-1.5 cursor-pointer ${
                              u.status === 'Active'
                                ? 'border-amber-500/40 text-amber-300 hover:bg-amber-500/15'
                                : 'border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/15'
                            }`}
                          >
                            {u.status === 'Active' ? (
                              <UserX className="w-4 h-4" />
                            ) : (
                              <UserCheck className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(u)}
                            title="Delete User"
                            className="rounded-lg border border-rose-500/40 p-1.5 text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 2. TRANSACTIONS APPROVAL */}
        {section === 'transactions' && (
          <div className="neon-panel-wide rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Processing', 'Completed', 'Rejected'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTxFilter(f)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    txFilter === f
                      ? 'purple-cta-btn text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-white/10 text-slate-300">
                  <tr>
                    <th className="py-3 px-3">ID &amp; Customer</th>
                    <th className="py-3 px-3">Type</th>
                    <th className="py-3 px-3">Method &amp; Ref</th>
                    <th className="py-3 px-3 text-right">Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 tabular-nums">
                  {filteredTxs.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/5">
                      <td className="py-3 px-3">
                        <div className="font-mono text-xs text-amber-300">{tx.id}</div>
                        <div className="text-xs text-white font-semibold">{tx.userName || 'Customer'}</div>
                      </td>
                      <td className="py-3 px-3 font-semibold text-white">{tx.type}</td>
                      <td className="py-3 px-3">
                        <div className="text-slate-200">{tx.method}</div>
                        <div className="font-mono text-[11px] text-slate-400">{tx.reference}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-white">
                        ${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`text-xs font-bold ${
                            tx.status === 'Completed'
                              ? 'text-emerald-400'
                              : tx.status === 'Processing'
                                ? 'text-amber-300'
                                : 'text-rose-400'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        {tx.status === 'Processing' ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleTxStatus(tx, 'Completed')}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-1 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleTxStatus(tx, 'Rejected')}
                              className="inline-flex items-center gap-1 rounded-lg bg-rose-500/20 border border-rose-400/50 px-2.5 py-1 text-xs font-bold text-rose-300 hover:bg-rose-500/30 cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">{tx.date}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. ACTIVE INVESTMENTS */}
        {section === 'investments' && (
          <div className="neon-panel-wide rounded-2xl p-4 sm:p-6 space-y-3">
            {(data?.investments ?? []).map((inv) => (
              <div
                key={inv.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-[#080420]/80 p-4"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display font-bold text-white">{inv.userName || 'Customer'}</span>
                    <span className="text-xs font-semibold text-amber-300">{inv.planLabel}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-300 tabular-nums">
                    Invested: <strong className="text-white">${inv.investedAmount.toLocaleString('en-US')}</strong>
                    {' · '}
                    Daily: <strong className="text-emerald-400">+${inv.dailyProfit.toLocaleString('en-US')}</strong>
                    {' · '}
                    Earned: <strong className="text-amber-300">${inv.earnedSoFar.toLocaleString('en-US')}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCreditProfit(inv.id)}
                  className="gold-cta-btn inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Credit Daily Profit (+${inv.dailyProfit.toLocaleString('en-US')})</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* 4. PLANS CONFIGURATION */}
        {section === 'plans' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(data?.plans ?? []).map((plan) => {
              const edit = planEdits[plan.id] || {
                investAmount: String(plan.investAmount),
                returnAmount: String(plan.returnAmount),
                dailyProfit: String(plan.dailyProfit),
              };
              return (
                <div key={plan.id} className="neon-panel-wide rounded-2xl p-5 space-y-3">
                  <div className="font-display text-lg font-extrabold text-gold-shimmer">
                    {plan.label}
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div>
                      <label className="block text-slate-300 mb-1">Invest Amount ($)</label>
                      <input
                        type="number"
                        value={edit.investAmount}
                        onChange={(e) =>
                          setPlanEdits((prev) => ({
                            ...prev,
                            [plan.id]: { ...edit, investAmount: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-amber-400/35 bg-[#080420] px-3 py-2 font-mono text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1">Return Amount ($)</label>
                      <input
                        type="number"
                        value={edit.returnAmount}
                        onChange={(e) =>
                          setPlanEdits((prev) => ({
                            ...prev,
                            [plan.id]: { ...edit, returnAmount: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-amber-400/35 bg-[#080420] px-3 py-2 font-mono text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1">Daily Profit ($)</label>
                      <input
                        type="number"
                        value={edit.dailyProfit}
                        onChange={(e) =>
                          setPlanEdits((prev) => ({
                            ...prev,
                            [plan.id]: { ...edit, dailyProfit: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-amber-400/35 bg-[#080420] px-3 py-2 font-mono text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSavePlan(plan.id)}
                    className="gold-cta-btn w-full rounded-full py-2 text-xs font-extrabold cursor-pointer"
                  >
                    Save Plan Live
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Manage User Balance & Info Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-amber-400/75 bg-[#0b0628] p-6 space-y-5 shadow-[0_0_45px_rgba(251,191,36,0.4)]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  Manage {editingUser.name}
                </h3>
                <p className="text-xs font-mono text-amber-300">
                  {editingUser.uid} · Balance: ${editingUser.balance.toLocaleString('en-US')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="text-slate-400 hover:text-white text-sm font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Wallet Balance Control */}
            <div className="rounded-xl border border-amber-400/40 bg-[#120b34] p-4 space-y-3">
              <div className="text-xs font-bold text-amber-200">Adjust Wallet Balance</div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['add', 'deduct', 'set'] as const).map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => setBalanceAction(act)}
                    className={`rounded-lg py-1.5 text-xs font-bold capitalize cursor-pointer ${
                      balanceAction === act
                        ? 'gold-cta-btn'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {act === 'add' ? '+ Add' : act === 'deduct' ? '- Deduct' : 'Set Exact'}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={balanceAmount}
                  onChange={(e) => setBalanceAmount(e.target.value)}
                  className="flex-1 rounded-lg border border-amber-400/40 bg-[#07041c] px-3 py-2 text-sm font-mono text-white"
                />
                <button
                  type="button"
                  onClick={handleApplyBalance}
                  className="gold-cta-btn rounded-lg px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Edit Customer Details / Password */}
            <form onSubmit={handleSaveUserEdit} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#07041c] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#07041c] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Set / Reset Customer Password (optional)
                </label>
                <input
                  type="password"
                  minLength={4}
                  value={editNewPassword}
                  onChange={(e) => setEditNewPassword(e.target.value)}
                  placeholder="Leave blank to keep existing"
                  className="w-full rounded-lg border border-white/15 bg-[#07041c] px-3 py-2 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="purple-cta-btn w-full rounded-full py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Save Customer Details
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
