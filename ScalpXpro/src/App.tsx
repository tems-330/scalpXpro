import { useState, useEffect, useCallback } from 'react';
import { TradingSignal, Stats } from './data/types';
import { generateSignals, generateSignal, generateStats } from './data/generateSignals';
import { Header } from './components/Header';
import { MarketTicker } from './components/MarketTicker';
import { StatsPanel } from './components/StatsPanel';
import { SignalCard } from './components/SignalCard';
import { PerformanceChart } from './components/PerformanceChart';
import { AlertBanner } from './components/AlertBanner';
import { RefreshCw, Wifi, Shield, Star } from 'lucide-react';

export function App() {
  const [signals, setSignals] = useState<TradingSignal[]>([]);
  const [stats, setStats] = useState<Stats>(generateStats());
  const [filter, setFilter] = useState('ALL');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [countdown, setCountdown] = useState(30);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Initialize signals
  useEffect(() => {
    setSignals(generateSignals(12));
  }, []);

  // Auto refresh
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          // Add new signal at top
          setSignals(prev => {
            const newSignal = generateSignal();
            const updated = [newSignal, ...prev.slice(0, 15)];
            return updated;
          });
          setStats(generateStats());
          setLastUpdate(new Date());
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleRefresh = useCallback(() => {
    setSignals(generateSignals(12));
    setStats(generateStats());
    setCountdown(30);
    setLastUpdate(new Date());
  }, []);

  const filteredSignals = signals.filter(s => {
    if (filter === 'ALL') return true;
    if (filter === 'FOREX') return s.market === 'FOREX';
    if (filter === 'CRYPTO') return s.market === 'CRYPTO';
    if (filter === 'INDICES') return s.market === 'INDICES';
    if (filter === 'ACTIVE') return s.status === 'ACTIVE';
    if (filter === 'STRONG') return s.strength === 'STRONG';
    return true;
  });

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Market Ticker */}
      <MarketTicker />

      {/* Header */}
      <Header activeFilter={filter} onFilterChange={setFilter} />

      {/* Alert Banner */}
      <AlertBanner />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="mb-6">
          <StatsPanel stats={stats} />
        </div>

        {/* Controls & Performance Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <div className="lg:col-span-2">
            <PerformanceChart />
          </div>
          <div className="space-y-4">
            {/* Auto Refresh Control */}
            <div className="bg-dark-700 border border-dark-600 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Wifi size={14} className="text-accent-cyan" /> 
                  Mise à Jour Automatique
                </h3>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`w-10 h-5 rounded-full transition-all relative ${autoRefresh ? 'bg-accent-green' : 'bg-dark-500'}`}
                >
                  <span className={`absolute w-4 h-4 rounded-full bg-white top-0.5 transition-all ${autoRefresh ? 'left-5.5' : 'left-0.5'}`} />
                </button>
              </div>
              {autoRefresh && (
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-dark-600 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-blue rounded-full transition-all duration-1000"
                      style={{ width: `${((30 - countdown) / 30) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 font-mono">{countdown}s</span>
                </div>
              )}
              <button
                onClick={handleRefresh}
                className="mt-3 w-full py-2 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-sm font-semibold hover:bg-accent-blue/20 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw size={14} /> Rafraîchir Maintenant
              </button>
              <div className="mt-2 text-[10px] text-gray-600 text-center">
                Dernière MAJ: {lastUpdate.toLocaleTimeString('fr-FR')}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-dark-700 border border-dark-600 rounded-xl p-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                <Star size={14} className="text-accent-yellow" /> 
                Conseils Scalping
              </h3>
              <ul className="space-y-2 text-xs text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-accent-green mt-0.5">▸</span>
                  <span>Tradez uniquement les signaux <strong className="text-white">FORTS</strong> avec confiance &gt;80%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green mt-0.5">▸</span>
                  <span>Respectez toujours le <strong className="text-white">Stop Loss</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green mt-0.5">▸</span>
                  <span>Ne risquez jamais plus de <strong className="text-white">1-2%</strong> par trade</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-green mt-0.5">▸</span>
                  <span>Privilégiez les sessions <strong className="text-white">Londres & New York</strong></span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Signals Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white">
              Signaux de Trading
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({filteredSignals.length} signaux)
              </span>
            </h2>
            <p className="text-xs text-gray-500">Signaux scalping générés par notre algorithme IA avancé</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Shield size={12} className="text-accent-green" />
            <span>Analyse multi-indicateurs</span>
          </div>
        </div>

        {/* Signals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSignals.map((signal) => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>

        {filteredSignals.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-3">📡</div>
            <h3 className="text-lg font-bold text-gray-400">Aucun signal disponible</h3>
            <p className="text-sm text-gray-600">Changez de filtre ou attendez de nouveaux signaux</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 mb-4 bg-dark-800 border border-dark-600 rounded-xl p-4 text-center">
          <p className="text-[11px] text-gray-600 leading-relaxed">
            ⚠️ <strong className="text-gray-500">Avertissement :</strong> Les signaux de trading présentés sont générés à titre éducatif et informatif uniquement.
            Le trading comporte des risques importants de perte en capital. Les performances passées ne garantissent pas les résultats futurs.
            Tradez de manière responsable et ne risquez jamais plus que ce que vous pouvez vous permettre de perdre.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-600 bg-dark-800 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span>ScalpX Pro © 2025</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span>Algorithme IA v3.2</span>
            <span>•</span>
            <span>Multi-Timeframe</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-accent-green">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
              Système Opérationnel
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
