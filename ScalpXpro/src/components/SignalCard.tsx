import { TradingSignal } from '../data/types';
import { MiniChart } from './MiniChart';
import { ArrowUpCircle, ArrowDownCircle, Clock, Target, Shield, Zap, CheckCircle, XCircle } from 'lucide-react';

interface SignalCardProps {
  signal: TradingSignal;
}

export function SignalCard({ signal }: SignalCardProps) {
  const isBuy = signal.direction === 'BUY';
  const isActive = signal.status === 'ACTIVE';
  const directionColor = isBuy ? 'text-accent-green' : 'text-accent-red';
  const directionBg = isBuy ? 'bg-accent-green/10 border-accent-green/30' : 'bg-accent-red/10 border-accent-red/30';
  const pulseClass = isActive ? (isBuy ? 'animate-pulse-green' : 'animate-pulse-red') : '';

  const strengthColor = signal.strength === 'STRONG' ? 'text-accent-green' : signal.strength === 'MODERATE' ? 'text-accent-yellow' : 'text-gray-400';
  const strengthBars = signal.strength === 'STRONG' ? 3 : signal.strength === 'MODERATE' ? 2 : 1;

  const marketColor = signal.market === 'FOREX' ? 'bg-accent-blue/20 text-accent-blue' : signal.market === 'CRYPTO' ? 'bg-accent-purple/20 text-accent-purple' : 'bg-accent-cyan/20 text-accent-cyan';

  const timeDiff = Math.round((Date.now() - signal.timestamp.getTime()) / 60000);
  const timeStr = timeDiff < 1 ? 'Just now' : timeDiff < 60 ? `${timeDiff}m ago` : `${Math.round(timeDiff / 60)}h ago`;

  const statusBadge = signal.status === 'ACTIVE'
    ? <span className="flex items-center gap-1 text-xs text-accent-cyan font-semibold"><span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" /> LIVE</span>
    : signal.status === 'HIT_TP'
    ? <span className="flex items-center gap-1 text-xs text-accent-green font-semibold"><CheckCircle size={12} /> TP HIT</span>
    : <span className="flex items-center gap-1 text-xs text-accent-red font-semibold"><XCircle size={12} /> SL HIT</span>;

  return (
    <div className={`animate-slide-in bg-dark-700 border border-dark-600 rounded-xl p-4 hover:border-dark-500 transition-all duration-300 hover:shadow-lg hover:shadow-dark-900/50 ${isActive ? 'ring-1 ring-accent-blue/20' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-10 h-10 rounded-lg ${directionBg} border flex items-center justify-center ${pulseClass}`}>
            {isBuy ? <ArrowUpCircle className="text-accent-green" size={22} /> : <ArrowDownCircle className="text-accent-red" size={22} />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-lg">{signal.pair}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${marketColor}`}>{signal.market}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Clock size={10} /> {timeStr}
              <span className="text-dark-500">|</span>
              <span>{signal.timeFrame}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          {statusBadge}
          <div className={`text-lg font-bold mt-0.5 ${directionColor}`}>
            {signal.direction}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-dark-800 rounded-lg p-2 mb-3">
        <MiniChart data={signal.chartData} direction={signal.direction} width={280} height={50} />
      </div>

      {/* Price Levels */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="bg-dark-800 rounded-lg p-2 text-center">
          <div className="text-[10px] text-gray-500 uppercase tracking-wider flex items-center justify-center gap-1"><Zap size={9} />Entry</div>
          <div className="text-sm font-mono font-bold text-white">{signal.entryPrice}</div>
        </div>
        <div className="bg-dark-800 rounded-lg p-2 text-center">
          <div className="text-[10px] text-accent-green uppercase tracking-wider flex items-center justify-center gap-1"><Target size={9} />TP</div>
          <div className="text-sm font-mono font-bold text-accent-green">{signal.takeProfit}</div>
        </div>
        <div className="bg-dark-800 rounded-lg p-2 text-center">
          <div className="text-[10px] text-accent-red uppercase tracking-wider flex items-center justify-center gap-1"><Shield size={9} />SL</div>
          <div className="text-sm font-mono font-bold text-accent-red">{signal.stopLoss}</div>
        </div>
      </div>

      {/* Details */}
      <div className="flex items-center justify-between text-xs mb-3">
        <div className="flex items-center gap-1">
          <span className="text-gray-500">R:R</span>
          <span className="text-white font-semibold">{signal.riskReward}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-500">Pips</span>
          <span className={`font-semibold font-mono ${signal.pips >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
            {signal.pips >= 0 ? '+' : ''}{signal.pips}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-500">Conf</span>
          <span className={`font-semibold ${signal.confidence >= 80 ? 'text-accent-green' : signal.confidence >= 60 ? 'text-accent-yellow' : 'text-gray-400'}`}>
            {signal.confidence}%
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className={`${strengthColor}`}>
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={`inline-block w-1 rounded-sm mr-0.5 ${i < strengthBars ? '' : 'opacity-20'}`} style={{
                height: `${8 + i * 3}px`,
                backgroundColor: i < strengthBars ? (signal.strength === 'STRONG' ? '#00e676' : signal.strength === 'MODERATE' ? '#ffc400' : '#9e9e9e') : '#9e9e9e',
                verticalAlign: 'bottom',
              }} />
            ))}
          </span>
          <span className={`${strengthColor} font-semibold`}>{signal.strength}</span>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex flex-wrap gap-1">
        {signal.indicators.map((ind, i) => (
          <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-dark-600 text-gray-400 border border-dark-500">
            {ind}
          </span>
        ))}
      </div>
    </div>
  );
}
