export type SignalDirection = 'BUY' | 'SELL';
export type SignalStrength = 'STRONG' | 'MODERATE' | 'WEAK';
export type SignalStatus = 'ACTIVE' | 'HIT_TP' | 'HIT_SL' | 'EXPIRED';
export type TimeFrame = '1m' | '5m' | '15m' | '30m';
export type MarketType = 'FOREX' | 'CRYPTO' | 'INDICES';

export interface TradingSignal {
  id: string;
  pair: string;
  market: MarketType;
  direction: SignalDirection;
  strength: SignalStrength;
  entryPrice: number;
  takeProfit: number;
  stopLoss: number;
  currentPrice: number;
  timeFrame: TimeFrame;
  status: SignalStatus;
  confidence: number;
  pips: number;
  riskReward: string;
  timestamp: Date;
  indicators: string[];
  chartData: number[];
}

export interface MarketPair {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  market: MarketType;
}

export interface Stats {
  totalSignals: number;
  winRate: number;
  totalPips: number;
  avgRR: number;
  todaySignals: number;
  activeSignals: number;
}
