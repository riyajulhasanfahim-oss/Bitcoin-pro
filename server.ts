import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type PaymentMethodId = 'bkash' | 'binance' | 'redtop' | 'bank';
type UserStatus = 'Active' | 'Suspended';
type Role = 'user' | 'admin';

interface StoredUser {
  id: string;
  uid: string;
  name: string;
  email: string;
  passwordHash: string | null;
  balance: number;
  status: UserStatus;
  phone: string;
  country: string;
  joinedAt: string;
  preferredMethod: PaymentMethodId;
  payoutAccount: string;
}

interface StoredPlan {
  id: string;
  investAmount: number;
  returnAmount: number;
  dailyProfit: number;
  durationDays: number;
  theme: 'blue' | 'gold' | 'purple';
  isPopular?: boolean;
  label: string;
}

interface StoredInvestment {
  id: string;
  userId: string;
  userName: string;
  planId: string;
  planLabel: string;
  investedAmount: number;
  targetReturn: number;
  dailyProfit: number;
  earnedSoFar: number;
  startedAt: string;
  method: PaymentMethodId;
  status: 'Active' | 'Completed';
}

interface StoredTransaction {
  id: string;
  userId: string;
  userName: string;
  type: 'Deposit' | 'Withdrawal' | 'Daily Profit' | 'Investment';
  amount: number;
  method: string;
  date: string;
  status: 'Completed' | 'Processing' | 'Rejected';
  reference: string;
}

interface SessionPayload {
  sub: string;
  role: Role;
  exp: number;
}

interface AuthedRequest extends Request {
  auth?: SessionPayload;
}

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

let claimedAdminHash: string | null = null;

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function verifyEnvPasscode(input: string, envSecret: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(envSecret).digest();
  return crypto.timingSafeEqual(a, b);
}

function signToken(sub: string, role: Role): string {
  const payload: SessionPayload = {
    sub,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 12,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.sub || !parsed.role || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeUser(u: StoredUser) {
  return {
    id: u.id,
    uid: u.uid,
    name: u.name,
    email: u.email,
    balance: u.balance,
    status: u.status,
    role: 'user' as const,
    phone: u.phone,
    country: u.country,
    joinedAt: u.joinedAt,
    preferredMethod: u.preferredMethod,
    payoutAccount: u.payoutAccount,
  };
}

// Initial In-Memory Platform Store
const plansStore: StoredPlan[] = [
  {
    id: 'starter-10',
    investAmount: 10,
    returnAmount: 11,
    dailyProfit: 1,
    durationDays: 1,
    theme: 'blue',
    label: 'Starter $10',
  },
  {
    id: 'silver-100',
    investAmount: 100,
    returnAmount: 120,
    dailyProfit: 10,
    durationDays: 2,
    theme: 'blue',
    label: 'Silver $100',
  },
  {
    id: 'gold-1000',
    investAmount: 1000,
    returnAmount: 1200,
    dailyProfit: 100,
    durationDays: 2,
    theme: 'gold',
    isPopular: true,
    label: 'Popular $1,000',
  },
  {
    id: 'platinum-10000',
    investAmount: 10000,
    returnAmount: 12000,
    dailyProfit: 1000,
    durationDays: 2,
    theme: 'blue',
    label: 'Platinum $10,000',
  },
  {
    id: 'vip-100000',
    investAmount: 100000,
    returnAmount: 120000,
    dailyProfit: 10000,
    durationDays: 2,
    theme: 'purple',
    label: 'VIP $100,000',
  },
];

const usersStore: StoredUser[] = [
  {
    id: 'usr-demo',
    uid: 'BCP-849201',
    name: 'Demo Investor',
    email: 'demo@bitcoinpro.io',
    passwordHash: null,
    balance: 1250,
    status: 'Active',
    phone: '+880 1712-345678',
    country: 'Bangladesh',
    joinedAt: 'December 2026',
    preferredMethod: 'bkash',
    payoutAccount: '01712-345678',
  },
  {
    id: 'usr-alex',
    uid: 'BCP-849202',
    name: 'Alex Rahman',
    email: 'alex.rahman@mail.com',
    passwordHash: null,
    balance: 4850,
    status: 'Active',
    phone: '+880 1819-440219',
    country: 'Bangladesh',
    joinedAt: 'November 2026',
    preferredMethod: 'binance',
    payoutAccount: 'BNP-4409128',
  },
  {
    id: 'usr-nadia',
    uid: 'BCP-849203',
    name: 'Nadia Islam',
    email: 'nadia.islam@mail.com',
    passwordHash: null,
    balance: 14200,
    status: 'Active',
    phone: '+880 1911-884320',
    country: 'Bangladesh',
    joinedAt: 'October 2026',
    preferredMethod: 'bank',
    payoutAccount: 'DBBL-110294812',
  },
  {
    id: 'usr-tariq',
    uid: 'BCP-849204',
    name: 'Tariq Hasan',
    email: 'tariq.hasan@mail.com',
    passwordHash: null,
    balance: 320,
    status: 'Suspended',
    phone: '+880 1615-992104',
    country: 'Bangladesh',
    joinedAt: 'December 2026',
    preferredMethod: 'redtop',
    payoutAccount: 'RT-992104',
  },
];

const investmentsStore: StoredInvestment[] = [
  {
    id: 'inv-1001',
    userId: 'usr-demo',
    userName: 'Demo Investor',
    planId: 'gold-1000',
    planLabel: 'Popular $1,000',
    investedAmount: 1000,
    targetReturn: 1200,
    dailyProfit: 100,
    earnedSoFar: 100,
    startedAt: 'Today, 09:15 AM',
    method: 'binance',
    status: 'Active',
  },
  {
    id: 'inv-1002',
    userId: 'usr-nadia',
    userName: 'Nadia Islam',
    planId: 'platinum-10000',
    planLabel: 'Platinum $10,000',
    investedAmount: 10000,
    targetReturn: 12000,
    dailyProfit: 1000,
    earnedSoFar: 2000,
    startedAt: 'Yesterday, 02:40 PM',
    method: 'bank',
    status: 'Active',
  },
];

const transactionsStore: StoredTransaction[] = [
  {
    id: 'TRX-89438',
    userId: 'usr-alex',
    userName: 'Alex Rahman',
    type: 'Withdrawal',
    amount: 450,
    method: 'bKash',
    date: '2026-12-06 15:05',
    status: 'Processing',
    reference: 'BKS-8812031',
  },
  {
    id: 'TRX-89436',
    userId: 'usr-nadia',
    userName: 'Nadia Islam',
    type: 'Deposit',
    amount: 2500,
    method: 'Bank Payment',
    date: '2026-12-06 14:48',
    status: 'Processing',
    reference: 'BNK-9930142',
  },
  {
    id: 'TRX-89435',
    userId: 'usr-demo',
    userName: 'Demo Investor',
    type: 'Withdrawal',
    amount: 150,
    method: 'bKash',
    date: '2026-12-06 14:20',
    status: 'Completed',
    reference: 'BKS-7721904',
  },
  {
    id: 'TRX-89430',
    userId: 'usr-demo',
    userName: 'Demo Investor',
    type: 'Daily Profit',
    amount: 100,
    method: 'BTC Trading Pool',
    date: '2026-12-06 13:40',
    status: 'Completed',
    reference: 'YLD-1001-D1',
  },
  {
    id: 'TRX-89422',
    userId: 'usr-demo',
    userName: 'Demo Investor',
    type: 'Investment',
    amount: 1000,
    method: 'Popular $1,000 Plan',
    date: '2026-12-06 09:15',
    status: 'Completed',
    reference: 'PLN-GOLD-01',
  },
  {
    id: 'TRX-89421',
    userId: 'usr-demo',
    userName: 'Demo Investor',
    type: 'Deposit',
    amount: 1000,
    method: 'Binance Pay',
    date: '2026-12-06 09:12',
    status: 'Completed',
    reference: 'BNP-4490128',
  },
];

function requireAuth(role?: Role) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!token) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const payload = verifyToken(token);
    if (!payload) {
      res.status(401).json({ error: 'Invalid or expired session token.' });
      return;
    }
    if (role && payload.role !== role) {
      res.status(403).json({ error: 'Insufficient permissions.' });
      return;
    }
    req.auth = payload;
    next();
  };
}

function formatNow(): string {
  return new Date().toISOString().slice(0, 16).replace('T', ' ');
}

function getMethodLabel(method: PaymentMethodId): string {
  const labels: Record<PaymentMethodId, string> = {
    bkash: 'bKash',
    binance: 'Binance Pay',
    redtop: 'RedTop',
    bank: 'Bank Payment',
  };
  return labels[method] || 'bKash';
}

export function createApiApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public Plans
  app.get('/api/plans', (_req, res) => {
    res.json({ plans: plansStore });
  });

  // Regular Customer Registration (always role: 'user')
  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, phone, country } = req.body ?? {};
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: 'Name, email, and password are required.' });
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (!cleanName || !cleanEmail.includes('@') || password.length < 4) {
      res.status(400).json({ error: 'Provide a valid name, email, and password (min 4 chars).' });
      return;
    }
    const existing = usersStore.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      res.status(409).json({ error: 'An account with this email already exists. Please login.' });
      return;
    }
    const newUser: StoredUser = {
      id: `usr-${Date.now().toString(36)}`,
      uid: `BCP-${Math.floor(100000 + Math.random() * 899999)}`,
      name: cleanName,
      email: cleanEmail,
      passwordHash: hashPassword(password),
      balance: 1250,
      status: 'Active',
      phone: typeof phone === 'string' && phone.trim() ? phone.trim() : '+880 17XX-XXXXXX',
      country: typeof country === 'string' && country.trim() ? country.trim() : 'Bangladesh',
      joinedAt: 'December 2026',
      preferredMethod: 'bkash',
      payoutAccount: typeof phone === 'string' && phone.trim() ? phone.trim() : 'Not set',
    };
    usersStore.unshift(newUser);
    const token = signToken(newUser.id, 'user');
    res.status(201).json({ token, user: sanitizeUser(newUser) });
  });

  // Regular Customer Login (always role: 'user')
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    const user = usersStore.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid customer email or password.' });
      return;
    }
    if (user.status === 'Suspended') {
      res.status(403).json({ error: 'This customer account is currently suspended by Admin.' });
      return;
    }
    const token = signToken(user.id, 'user');
    res.json({ token, user: sanitizeUser(user) });
  });

  // Quick Regular Customer Demo Access (strictly normal 'user' role, never admin)
  app.post('/api/auth/demo-customer', (_req, res) => {
    const demoUser = usersStore.find((u) => u.id === 'usr-demo') || usersStore[0];
    if (!demoUser) {
      res.status(404).json({ error: 'Demo customer unavailable.' });
      return;
    }
    if (demoUser.status === 'Suspended') {
      res.status(403).json({ error: 'Demo customer account is suspended by Admin.' });
      return;
    }
    const token = signToken(demoUser.id, 'user');
    res.json({
      token,
      user: sanitizeUser(demoUser),
      investments: investmentsStore.filter((i) => i.userId === demoUser.id),
      transactions: transactionsStore.filter((t) => t.userId === demoUser.id),
    });
  });

  // Authenticated Customer Endpoints
  app.get('/api/user/me', requireAuth('user'), (req: AuthedRequest, res) => {
    const user = usersStore.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    res.json({
      user: sanitizeUser(user),
      investments: investmentsStore.filter((i) => i.userId === user.id),
      transactions: transactionsStore.filter((t) => t.userId === user.id),
    });
  });

  app.patch('/api/user/profile', requireAuth('user'), (req: AuthedRequest, res) => {
    const user = usersStore.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    const { name, email, phone, country, preferredMethod, payoutAccount } = req.body ?? {};
    if (typeof name === 'string' && name.trim()) user.name = name.trim();
    if (typeof email === 'string' && email.trim().includes('@')) {
      user.email = email.trim().toLowerCase();
    }
    if (typeof phone === 'string') user.phone = phone.trim();
    if (typeof country === 'string') user.country = country.trim();
    if (
      preferredMethod === 'bkash' ||
      preferredMethod === 'binance' ||
      preferredMethod === 'redtop' ||
      preferredMethod === 'bank'
    ) {
      user.preferredMethod = preferredMethod;
    }
    if (typeof payoutAccount === 'string') user.payoutAccount = payoutAccount.trim();
    res.json({ user: sanitizeUser(user) });
  });

  app.post('/api/user/invest', requireAuth('user'), (req: AuthedRequest, res) => {
    const user = usersStore.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    if (user.status === 'Suspended') {
      res.status(403).json({ error: 'Account suspended.' });
      return;
    }
    const { planId, method, reference } = req.body ?? {};
    const plan = plansStore.find((p) => p.id === planId);
    if (!plan) {
      res.status(400).json({ error: 'Invalid investment plan.' });
      return;
    }
    const payMethod: PaymentMethodId =
      method === 'bkash' || method === 'binance' || method === 'redtop' || method === 'bank'
        ? method
        : 'binance';

    const inv: StoredInvestment = {
      id: `inv-${Date.now().toString().slice(-5)}`,
      userId: user.id,
      userName: user.name,
      planId: plan.id,
      planLabel: plan.label,
      investedAmount: plan.investAmount,
      targetReturn: plan.returnAmount,
      dailyProfit: plan.dailyProfit,
      earnedSoFar: 0,
      startedAt: 'Just now',
      method: payMethod,
      status: 'Active',
    };
    const tx: StoredTransaction = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      userId: user.id,
      userName: user.name,
      type: 'Investment',
      amount: plan.investAmount,
      method: `${plan.label} (${payMethod.toUpperCase()})`,
      date: formatNow(),
      status: 'Completed',
      reference: typeof reference === 'string' && reference.trim() ? reference.trim() : `INV-${inv.id}`,
    };
    investmentsStore.unshift(inv);
    transactionsStore.unshift(tx);
    res.status(201).json({ investment: inv, transaction: tx, user: sanitizeUser(user) });
  });

  app.post('/api/user/wallet', requireAuth('user'), (req: AuthedRequest, res) => {
    const user = usersStore.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    if (user.status === 'Suspended') {
      res.status(403).json({ error: 'Account suspended.' });
      return;
    }
    const { mode, method, amount, account } = req.body ?? {};
    const numericAmount = Number(amount);
    if (
      (mode !== 'deposit' && mode !== 'withdraw') ||
      !Number.isFinite(numericAmount) ||
      numericAmount < 10
    ) {
      res.status(400).json({ error: 'Valid mode and minimum $10 amount required.' });
      return;
    }
    if (mode === 'withdraw' && numericAmount > user.balance) {
      res.status(400).json({ error: 'Insufficient wallet balance.' });
      return;
    }
    const payMethod: PaymentMethodId =
      method === 'bkash' || method === 'binance' || method === 'redtop' || method === 'bank'
        ? method
        : 'bkash';

    if (mode === 'deposit') {
      user.balance = Number((user.balance + numericAmount).toFixed(2));
    } else {
      user.balance = Number((user.balance - numericAmount).toFixed(2));
    }

    const tx: StoredTransaction = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      userId: user.id,
      userName: user.name,
      type: mode === 'deposit' ? 'Deposit' : 'Withdrawal',
      amount: numericAmount,
      method: getMethodLabel(payMethod),
      date: formatNow(),
      status: 'Completed',
      reference: typeof account === 'string' && account.trim() ? account.trim() : 'WALLET-OP',
    };
    transactionsStore.unshift(tx);
    res.status(201).json({ user: sanitizeUser(user), transaction: tx });
  });

  app.post('/api/user/claim-profit', requireAuth('user'), (req: AuthedRequest, res) => {
    const user = usersStore.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    const { investmentId } = req.body ?? {};
    const inv = investmentsStore.find((i) => i.id === investmentId && i.userId === user.id);
    if (!inv) {
      res.status(404).json({ error: 'Investment not found for your account.' });
      return;
    }
    inv.earnedSoFar += inv.dailyProfit;
    user.balance = Number((user.balance + inv.dailyProfit).toFixed(2));
    const tx: StoredTransaction = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      userId: user.id,
      userName: user.name,
      type: 'Daily Profit',
      amount: inv.dailyProfit,
      method: inv.planLabel,
      date: formatNow(),
      status: 'Completed',
      reference: `YLD-${inv.id.toUpperCase()}`,
    };
    transactionsStore.unshift(tx);
    res.json({ user: sanitizeUser(user), investment: inv, transaction: tx });
  });

  // Admin Status Check (does NOT expose secrets)
  app.get('/api/admin/status', (_req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    res.json({
      configuredViaEnv: Boolean(envPass),
      needsSetup: !envPass && !claimedAdminHash,
    });
  });

  // First-Run Admin Password Setup (locks itself once claimed or when ADMIN_PASSCODE is set)
  app.post('/api/admin/setup', (req, res) => {
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass || claimedAdminHash) {
      res.status(403).json({ error: 'Admin password is already configured. Please login.' });
      return;
    }
    const { password } = req.body ?? {};
    if (typeof password !== 'string' || password.trim().length < 6) {
      res.status(400).json({ error: 'Admin password must be at least 6 characters.' });
      return;
    }
    claimedAdminHash = hashPassword(password.trim());
    const token = signToken('admin-root', 'admin');
    res.status(201).json({ token });
  });

  // Admin Password Login
  app.post('/api/admin/login', (req, res) => {
    const { password } = req.body ?? {};
    if (typeof password !== 'string' || !password) {
      res.status(400).json({ error: 'Admin password is required.' });
      return;
    }
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    if (envPass) {
      if (!verifyEnvPasscode(password, envPass)) {
        res.status(401).json({ error: 'Incorrect admin password.' });
        return;
      }
      const token = signToken('admin-root', 'admin');
      res.json({ token });
      return;
    }

    if (!claimedAdminHash) {
      res.status(409).json({ error: 'Admin password not yet set up.', needsSetup: true });
      return;
    }
    if (!verifyPassword(password, claimedAdminHash)) {
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }
    const token = signToken('admin-root', 'admin');
    res.json({ token });
  });

  // Protected Admin Overview
  app.get('/api/admin/overview', requireAuth('admin'), (_req, res) => {
    const users = usersStore.map((u) => {
      const userInvs = investmentsStore.filter((i) => i.userId === u.id);
      return {
        ...sanitizeUser(u),
        totalInvested: userInvs.reduce((acc, i) => acc + i.investedAmount, 0),
        totalEarned: userInvs.reduce((acc, i) => acc + i.earnedSoFar, 0),
      };
    });

    res.json({
      stats: {
        totalUsers: usersStore.length,
        activeUsers: usersStore.filter((u) => u.status === 'Active').length,
        totalWalletBalance: usersStore.reduce((acc, u) => acc + u.balance, 0),
        totalInvested: investmentsStore.reduce((acc, i) => acc + i.investedAmount, 0),
        pendingTransactions: transactionsStore.filter((t) => t.status === 'Processing').length,
        totalTransactions: transactionsStore.length,
      },
      users,
      transactions: transactionsStore,
      investments: investmentsStore,
      plans: plansStore,
    });
  });

  // Admin: Create Customer Account
  app.post('/api/admin/users', requireAuth('admin'), (req, res) => {
    const { name, email, password, balance, phone, country } = req.body ?? {};
    if (typeof name !== 'string' || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ error: 'Valid name and email required.' });
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    if (usersStore.some((u) => u.email.toLowerCase() === cleanEmail)) {
      res.status(409).json({ error: 'Email already exists.' });
      return;
    }
    const initialBal = Number(balance);
    const created: StoredUser = {
      id: `usr-${Date.now().toString(36)}`,
      uid: `BCP-${Math.floor(100000 + Math.random() * 899999)}`,
      name: name.trim(),
      email: cleanEmail,
      passwordHash: typeof password === 'string' && password.length >= 4 ? hashPassword(password) : null,
      balance: Number.isFinite(initialBal) && initialBal >= 0 ? initialBal : 0,
      status: 'Active',
      phone: typeof phone === 'string' && phone.trim() ? phone.trim() : '+880 17XX-XXXXXX',
      country: typeof country === 'string' && country.trim() ? country.trim() : 'Bangladesh',
      joinedAt: 'December 2026',
      preferredMethod: 'bkash',
      payoutAccount: typeof phone === 'string' && phone.trim() ? phone.trim() : 'Not set',
    };
    usersStore.unshift(created);
    res.status(201).json({ user: sanitizeUser(created) });
  });

  // Admin: Update User Balance, Status, Info, or Password
  app.patch('/api/admin/users/:id', requireAuth('admin'), (req, res) => {
    const user = usersStore.find((u) => u.id === req.params.id);
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    const { name, email, phone, country, status, balanceAction, balanceAmount, newPassword } =
      req.body ?? {};

    if (typeof name === 'string' && name.trim()) user.name = name.trim();
    if (typeof email === 'string' && email.includes('@')) user.email = email.trim().toLowerCase();
    if (typeof phone === 'string') user.phone = phone.trim();
    if (typeof country === 'string') user.country = country.trim();
    if (status === 'Active' || status === 'Suspended') user.status = status;
    if (typeof newPassword === 'string' && newPassword.trim().length >= 4) {
      user.passwordHash = hashPassword(newPassword.trim());
    }

    const amt = Number(balanceAmount);
    if (Number.isFinite(amt) && amt >= 0) {
      if (balanceAction === 'set') {
        user.balance = Number(amt.toFixed(2));
      } else if (balanceAction === 'add') {
        user.balance = Number((user.balance + amt).toFixed(2));
        transactionsStore.unshift({
          id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
          userId: user.id,
          userName: user.name,
          type: 'Deposit',
          amount: amt,
          method: 'Admin Credit',
          date: formatNow(),
          status: 'Completed',
          reference: `ADM-CR-${Date.now().toString().slice(-4)}`,
        });
      } else if (balanceAction === 'deduct') {
        user.balance = Number(Math.max(0, user.balance - amt).toFixed(2));
        transactionsStore.unshift({
          id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
          userId: user.id,
          userName: user.name,
          type: 'Withdrawal',
          amount: amt,
          method: 'Admin Debit',
          date: formatNow(),
          status: 'Completed',
          reference: `ADM-DB-${Date.now().toString().slice(-4)}`,
        });
      }
    }

    res.json({ user: sanitizeUser(user) });
  });

  // Admin: Delete User
  app.delete('/api/admin/users/:id', requireAuth('admin'), (req, res) => {
    const idx = usersStore.findIndex((u) => u.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    usersStore.splice(idx, 1);
    res.json({ deleted: true });
  });

  // Admin: Approve or Reject Transaction
  app.patch('/api/admin/transactions/:id', requireAuth('admin'), (req, res) => {
    const tx = transactionsStore.find((t) => t.id === req.params.id);
    if (!tx) {
      res.status(404).json({ error: 'Transaction not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (status !== 'Completed' && status !== 'Processing' && status !== 'Rejected') {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const prevStatus = tx.status;
    tx.status = status;

    const owner = usersStore.find((u) => u.id === tx.userId);
    if (owner && prevStatus === 'Processing' && status === 'Completed') {
      if (tx.type === 'Deposit') {
        owner.balance = Number((owner.balance + tx.amount).toFixed(2));
      } else if (tx.type === 'Withdrawal') {
        owner.balance = Number(Math.max(0, owner.balance - tx.amount).toFixed(2));
      }
    }
    res.json({ transaction: tx });
  });

  // Admin: Credit Daily Profit to an Investment
  app.post('/api/admin/investments/:id/credit', requireAuth('admin'), (req, res) => {
    const inv = investmentsStore.find((i) => i.id === req.params.id);
    if (!inv) {
      res.status(404).json({ error: 'Investment not found.' });
      return;
    }
    const owner = usersStore.find((u) => u.id === inv.userId);
    inv.earnedSoFar += inv.dailyProfit;
    if (owner) {
      owner.balance = Number((owner.balance + inv.dailyProfit).toFixed(2));
    }
    const tx: StoredTransaction = {
      id: `TRX-${Math.floor(10000 + Math.random() * 89999)}`,
      userId: inv.userId,
      userName: inv.userName,
      type: 'Daily Profit',
      amount: inv.dailyProfit,
      method: `${inv.planLabel} (Admin Payout)`,
      date: formatNow(),
      status: 'Completed',
      reference: `ADM-YLD-${inv.id.toUpperCase()}`,
    };
    transactionsStore.unshift(tx);
    res.json({ investment: inv, transaction: tx });
  });

  // Admin: Update Plan Pricing & Yields
  app.patch('/api/admin/plans/:id', requireAuth('admin'), (req, res) => {
    const plan = plansStore.find((p) => p.id === req.params.id);
    if (!plan) {
      res.status(404).json({ error: 'Plan not found.' });
      return;
    }
    const { investAmount, returnAmount, dailyProfit } = req.body ?? {};
    if (Number.isFinite(Number(investAmount)) && Number(investAmount) > 0) {
      plan.investAmount = Number(investAmount);
    }
    if (Number.isFinite(Number(returnAmount)) && Number(returnAmount) > 0) {
      plan.returnAmount = Number(returnAmount);
    }
    if (Number.isFinite(Number(dailyProfit)) && Number(dailyProfit) > 0) {
      plan.dailyProfit = Number(dailyProfit);
    }
    res.json({ plan });
  });

  return app;
}

async function startServer() {
  const app = createApiApp();

  // Vite middleware in dev / static dist in prod
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`BitCoin Pro server listening on http://0.0.0.0:${port}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
