import {
  ActiveInvestment,
  CandlePoint,
  InvestmentPlan,
  PaymentMethod,
  Timeframe,
  TransactionRecord,
} from '../types/crypto';

export const INVESTMENT_PLANS: InvestmentPlan[] = [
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

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'bkash',
    name: 'bKash',
    accountHint: '017XX-XXXXXX (Personal / Merchant Wallet)',
    processingTime: 'Instant (1–3 min)',
    minAmount: 10,
    feeText: '0% Fee',
  },
  {
    id: 'binance',
    name: 'Binance Pay',
    accountHint: 'Binance Pay ID or USDT TRC20 Address',
    processingTime: 'Instant Confirmation',
    minAmount: 10,
    feeText: '0% Network Fee',
  },
  {
    id: 'redtop',
    name: 'RedTop',
    accountHint: 'RedTop Wallet ID / Registered Number',
    processingTime: 'Instant (Under 2 min)',
    minAmount: 10,
    feeText: '0% Fee',
  },
  {
    id: 'bank',
    name: 'Bank Payment',
    accountHint: 'IBAN / Routing & Account Number',
    processingTime: '15–45 Minutes',
    minAmount: 100,
    feeText: 'Standard Clearing',
  },
];

function generateCandles(
  seedOffset: number,
  volatility: number,
  stepSeconds: number,
  count = 54
): CandlePoint[] {
  const points: CandlePoint[] = [];
  let price = 98420 + seedOffset * 25;
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const t = new Date(now.getTime() - (count - 1 - i) * stepSeconds * 1000);
    const label =
      stepSeconds >= 86400
        ? t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : stepSeconds < 60
          ? t.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false,
            })
          : t.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            });

    const wave =
      Math.sin((i + seedOffset) * 0.34) * volatility * 0.85 +
      Math.cos((i + seedOffset) * 0.72) * volatility * 0.45 +
      (i / count) * (stepSeconds < 60 ? 220 : 1450);

    const baseFloor = stepSeconds < 60 ? 98530 : 97050;
    const targetClose =
      baseFloor + wave + (((i * 17 + seedOffset * 13) % 9) - 4) * (volatility * 0.14);
    const open = i === 0 ? price : points[i - 1].close;
    const close = i === count - 1 ? 98750.32 : Number(targetClose.toFixed(2));
    const wickUp = Math.abs(Math.sin(i * 1.9 + seedOffset)) * volatility * 0.48 + (stepSeconds < 60 ? 8 : 45);
    const wickDown = Math.abs(Math.cos(i * 1.4 + seedOffset)) * volatility * 0.45 + (stepSeconds < 60 ? 7 : 40);

    const high = Number((Math.max(open, close) + wickUp).toFixed(2));
    const low = Number((Math.min(open, close) - wickDown).toFixed(2));
    const volume = Math.round(14 + Math.abs(close - open) * 0.28 + ((i * 29) % 42));

    points.push({
      time: label,
      open: Number(open.toFixed(2)),
      high,
      low,
      close,
      volume,
    });
    price = close;
  }

  return points;
}

export const INITIAL_CANDLES_BY_TF: Record<Timeframe, CandlePoint[]> = {
  '1s': generateCandles(0, 38, 1),
  '1m': generateCandles(1, 140, 60),
  '5m': generateCandles(2, 210, 300),
  '15m': generateCandles(3, 290, 900),
  '1h': generateCandles(4, 380, 3600),
  '4h': generateCandles(5, 520, 14400),
  '1d': generateCandles(6, 740, 86400),
};

export const INITIAL_ACTIVE_INVESTMENTS: ActiveInvestment[] = [
  {
    id: 'inv-1001',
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
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TRX-89421',
    type: 'Deposit',
    amount: 1000,
    method: 'Binance Pay',
    date: '2026-12-06 09:12',
    status: 'Completed',
    reference: 'BNP-4490128',
  },
  {
    id: 'TRX-89422',
    type: 'Investment',
    amount: 1000,
    method: 'Popular $1,000 Plan',
    date: '2026-12-06 09:15',
    status: 'Completed',
    reference: 'PLN-GOLD-01',
  },
  {
    id: 'TRX-89430',
    type: 'Daily Profit',
    amount: 100,
    method: 'BTC Trading Pool',
    date: '2026-12-06 13:40',
    status: 'Completed',
    reference: 'YLD-1001-D1',
  },
  {
    id: 'TRX-89435',
    type: 'Withdrawal',
    amount: 150,
    method: 'bKash',
    date: '2026-12-06 14:20',
    status: 'Completed',
    reference: 'BKS-7721904',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How do daily profits work on BitCoin Pro?',
    a: 'Select any flexible investment plan from $10 to $100,000. Once your deposit is confirmed, daily profit accrues automatically every 24 hours and can be withdrawn anytime.',
  },
  {
    q: 'Which deposit & withdrawal methods are supported?',
    a: 'We support instant local and global rails including bKash, Binance Pay (USDT / BTC), RedTop, and direct Bank Payment transfers with transparent status tracking.',
  },
  {
    q: 'How fast are payouts processed?',
    a: 'bKash, Binance Pay, and RedTop withdrawals are processed within 1 to 3 minutes. Direct Bank Payment settlements complete within 15 to 45 minutes.',
  },
  {
    q: 'Can I hold multiple active investment plans at once?',
    a: 'Yes! You can combine multiple Starter, Silver, Popular, Platinum, or VIP plans simultaneously from your Dashboard and track every payout in real time.',
  },
  {
    q: 'How do I reach 24/7 customer support?',
    a: 'Use the support form on the FAQ page or message our Telegram support channel linked in the footer for round-the-clock live assistance.',
  },
];
