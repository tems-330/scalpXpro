import { TradingSignal, MarketPair, SignalDirection, SignalStrength, TimeFrame, SignalStatus, MarketType, Stats } from './types';

const FOREX_PAIRS = [
  { symbol: 'EUR/USD', basePrice: 1.0876 },
  { symbol: 'GBP/USD', basePrice: 1.2654 },
  { symbol: 'USD/JPY', basePrice: 149.82 },
  { symbol: 'AUD/USD', basePrice: 0.6543 },
  { symbol: 'USD/CAD', basePrice: 1.3612 },
  { symbol: 'EUR/GBP', basePrice: 0.8595 },
  { symbol: 'GBP/JPY', basePrice: 189.54 },
  { symbol: 'EUR/JPY', basePrice: 162.87 },
  { symbol: 'NZD/USD', basePrice: 0.6098 },
  { symbol: 'USD/CHF', basePrice: 0.8765 },
];

const CRYPTO_PAIRS = [
  { symbol: 'BTC/USD', basePrice: 97542 },
  { symbol: 'ETH/USD', basePrice: 3421 },
  { symbol: 'SOL/USD', basePrice: 187.5 },
  { symbol: 'XRP/USD', basePrice: 2.34 },
  { symbol: 'BNB/USD', basePrice: 612 },
  { symbol: 'ADA/USD', basePrice: 0.892 },
  { symbol: 'DOGE/USD', basePrice: 0.321 },
  { symbol: 'AVAX/USD', basePrice: 38.7 },
];

const INDICES = [
  { symbol: 'US30', basePrice: 42856 },
  { symbol: 'NAS100', basePrice: 19234 },
  { symbol: 'SPX500', basePrice: 5892 },
  { symbol: 'GER40', basePrice: 19876 },
  { symbol: 'UK100', basePrice: 8234 },
];

const INDICATORS = [
  'RSI Divergence', 'MACD Cross', 'EMA 9/21 Cross', 'Bollinger Squeeze',
  'VWAP Rejection', 'Order Block', 'Fair Value Gap', 'Liquidity Sweep',
  'Stochastic Oversold', 'Stochastic Overbought', 'Ichimoku Cloud Break',
  'Support Bounce', 'Resistance Rejection', 'Fibonacci 61.8%', 'Volume Spike',
  'Hammer Candle', 'Engulfing Pattern', 'Double Bottom', 'Head & Shoulders',
  'Trendline Break', 'Supply Zone', 'Demand Zone', 'Momentum Shift'
];

function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateChartData(direction: SignalDirection, length: number = 30): number[] {
  const data: number[] = [];
  let value = 50 + Math.random() * 20;
  for (let i = 0; i < length; i++) {
    const trend = direction === 'BUY' ? 0.3 : -0.3;
    const noise = (Math.random() - 0.5) * 4;
    value += trend + noise;
    value = Math.max(10, Math.min(90, value));
    data.push(value);
  }
  return data;
}

function getPriceDecimals(symbol: string): number {
  if (symbol.includes('JPY')) return 2;
  if (symbol.includes('BTC')) return 0;
  if (symbol.includes('ETH')) return 1;
  if (symbol.includes('SOL') || symbol.includes('BNB') || symbol.includes('AVAX')) return 1;
  if (symbol.includes('US30') || symbol.includes('NAS') || symbol.includes('SPX') || symbol.includes('GER') || symbol.includes('UK')) return 0;
  if (symbol.includes('XRP') || symbol.includes('ADA') || symbol.includes('DOGE')) return 4;
  return 4;
}

export function generateSignal(id?: string): TradingSignal {
  const marketType = randomChoice<MarketType>(['FOREX', 'FOREX', 'CRYPTO', 'INDICES']);
  const pairList = marketType === 'FOREX' ? FOREX_PAIRS : marketType === 'CRYPTO' ? CRYPTO_PAIRS : INDICES;
  const pair = randomChoice(pairList);
  const direction: SignalDirection = Math.random() > 0.5 ? 'BUY' : 'SELL';
  const strength: SignalStrength = randomChoice(['STRONG', 'STRONG', 'MODERATE', 'MODERATE', 'WEAK']);
  const timeFrame: TimeFrame = randomChoice(['1m', '5m', '5m', '15m', '15m', '30m']);

  const decimals = getPriceDecimals(pair.symbol);
  const volatility = pair.basePrice * (marketType === 'CRYPTO' ? 0.005 : marketType === 'INDICES' ? 0.002 : 0.001);
  
  const entryPrice = +(pair.basePrice + (Math.random() - 0.5) * volatility * 2).toFixed(decimals);
  const spread = volatility * randomFloat(0.3, 1.5);
  
  const takeProfit = direction === 'BUY' 
    ? +(entryPrice + spread).toFixed(decimals) 
    : +(entryPrice - spread).toFixed(decimals);
  const stopLoss = direction === 'BUY'
    ? +(entryPrice - spread * randomFloat(0.3, 0.6)).toFixed(decimals)
    : +(entryPrice + spread * randomFloat(0.3, 0.6)).toFixed(decimals);

  const currentPrice = +(entryPrice + (Math.random() - 0.45) * spread * 0.5).toFixed(decimals);

  const pipsMultiplier = pair.symbol.includes('JPY') ? 100 : pair.symbol.includes('BTC') ? 1 : pair.symbol.includes('US30') || pair.symbol.includes('NAS') || pair.symbol.includes('SPX') || pair.symbol.includes('GER') || pair.symbol.includes('UK') ? 1 : 10000;
  const pips = +((currentPrice - entryPrice) * (direction === 'BUY' ? 1 : -1) * pipsMultiplier).toFixed(1);

  const tpDistance = Math.abs(takeProfit - entryPrice);
  const slDistance = Math.abs(stopLoss - entryPrice);
  const rr = slDistance > 0 ? (tpDistance / slDistance).toFixed(1) : '2.0';

  const confidence = strength === 'STRONG' ? randomInt(80, 97) : strength === 'MODERATE' ? randomInt(60, 79) : randomInt(40, 59);

  const numIndicators = randomInt(2, 4);
  const indicators: string[] = [];
  const shuffled = [...INDICATORS].sort(() => 0.5 - Math.random());
  for (let i = 0; i < numIndicators; i++) {
    indicators.push(shuffled[i]);
  }

  const statusRoll = Math.random();
  let status: SignalStatus = 'ACTIVE';
  if (statusRoll > 0.7) status = 'HIT_TP';
  else if (statusRoll > 0.6) status = 'HIT_SL';

  const minutesAgo = randomInt(1, 45);
  const timestamp = new Date(Date.now() - minutesAgo * 60000);

  return {
    id: id || `SIG-${Date.now()}-${randomInt(1000, 9999)}`,
    pair: pair.symbol,
    market: marketType,
    direction,
    strength,
    entryPrice,
    takeProfit,
    stopLoss,
    currentPrice,
    timeFrame,
    status,
    confidence,
    pips,
    riskReward: `1:${rr}`,
    timestamp,
    indicators,
    chartData: generateChartData(direction),
  };
}

export function generateSignals(count: number): TradingSignal[] {
  return Array.from({ length: count }, (_, i) => generateSignal(`SIG-${i}`));
}

export function generateMarketTicker(): MarketPair[] {
  const allPairs = [...FOREX_PAIRS, ...CRYPTO_PAIRS, ...INDICES];
  return allPairs.map(p => {
    const changePercent = randomFloat(-2.5, 2.5);
    const change = p.basePrice * (changePercent / 100);
    const market: MarketType = FOREX_PAIRS.includes(p) ? 'FOREX' : CRYPTO_PAIRS.includes(p) ? 'CRYPTO' : 'INDICES';
    return {
      symbol: p.symbol,
      price: +(p.basePrice + change).toFixed(getPriceDecimals(p.symbol)),
      change: +change.toFixed(getPriceDecimals(p.symbol)),
      changePercent: +changePercent.toFixed(2),
      market,
    };
  });
}

export function generateStats(): Stats {
  return {
    totalSignals: randomInt(1240, 1380),
    winRate: +randomFloat(78, 89).toFixed(1),
    totalPips: randomInt(8500, 12400),
    avgRR: +randomFloat(1.8, 2.6).toFixed(1),
    todaySignals: randomInt(12, 28),
    activeSignals: randomInt(4, 9),
  };
}
