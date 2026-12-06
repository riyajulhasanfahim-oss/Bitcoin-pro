export type NavTab = 'home' | 'plans' | 'dashboard' | 'profile' | 'transaction' | 'faq' | 'admin';

export type PaymentMethodId = 'bkash' | 'binance' | 'redtop' | 'bank';

export type PlanTheme = 'blue' | 'gold' | 'purple';

export type UserStatus = 'Active' | 'Suspended';

export interface InvestmentPlan {
  id: string;
  investAmount: number;
  returnAmount: number;
  dailyProfit: number;
  durationDays: number;
  theme: PlanTheme;
  isPopular?: boolean;
  label: string;
}

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  accountHint: string;
  processingTime: string;
  minAmount: number;
  feeText: string;
}

export interface CandlePoint {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type Timeframe = '1s' | '1m' | '5m' | '15m' | '1h' | '4h' | '1d';

export interface ActiveInvestment {
  id: string;
  userId?: string;
  userName?: string;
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

export interface TransactionRecord {
  id: string;
  userId?: string;
  userName?: string;
  type: 'Deposit' | 'Withdrawal' | 'Daily Profit' | 'Investment';
  amount: number;
  method: string;
  date: string;
  status: 'Completed' | 'Processing' | 'Rejected';
  reference: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  balance: number;
  status?: UserStatus;
  role?: 'user' | 'admin';
  uid?: string;
  phone?: string;
  country?: string;
  joinedAt?: string;
  preferredMethod?: PaymentMethodId;
  payoutAccount?: string;
}

export interface AdminUserRecord extends UserProfile {
  id: string;
  uid: string;
  status: UserStatus;
  totalInvested: number;
  totalEarned: number;
}

export interface AdminOverviewData {
  stats: {
    totalUsers: number;
    activeUsers: number;
    totalWalletBalance: number;
    totalInvested: number;
    pendingTransactions: number;
    totalTransactions: number;
  };
  users: AdminUserRecord[];
  transactions: TransactionRecord[];
  investments: ActiveInvestment[];
  plans: InvestmentPlan[];
}
