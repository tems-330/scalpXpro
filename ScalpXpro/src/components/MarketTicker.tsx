import { useEffect, useState } from 'react';
import { MarketPair } from '../data/types';
import { generateMarketTicker } from '../data/generateSignals';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function MarketTicker() {
  const [pairs, setPairs] = useState<MarketPair[]>(generateMarketTicker());

  useEffect(() => {
    const interval = setInterval(() => {
      setPairs(generateMarketTicker());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const doubled = [...pairs, ...pairs];

  return (
    <div className="bg-dark-800 border-b border-dark-600 overflow-hidden py-2">
      <div className="ticker-scroll flex gap-8 whitespace-nowrap w-max">
        {doubled.map((pair, i) => (
          <div key={`${pair.symbol}-${i}`} className="flex items-center gap-2 text-sm">
            <span className="text-gray-400 font-medium">{pair.symbol}</span>
            <span className="text-white font-mono">{pair.price}</span>
            <span className={`flex items-center gap-0.5 font-mono text-xs ${pair.changePercent >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
              {pair.changePercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {pair.changePercent >= 0 ? '+' : ''}{pair.changePercent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
