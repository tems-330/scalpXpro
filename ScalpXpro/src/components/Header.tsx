import { Activity, Zap, Bell } from 'lucide-react';

interface HeaderProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function Header({ activeFilter, onFilterChange }: HeaderProps) {
  const filters = ['ALL', 'FOREX', 'CRYPTO', 'INDICES', 'ACTIVE', 'STRONG'];

  return (
    <header className="bg-dark-800/80 backdrop-blur-md border-b border-dark-600 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
              <Zap className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Scalp<span className="text-accent-blue">X</span> Pro
              </h1>
              <p className="text-xs text-gray-500">Signaux de Trading Scalping en Temps Réel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
              <Activity size={12} className="animate-pulse" />
              <span className="font-semibold">MARCHÉ OUVERT</span>
            </div>
            <button className="w-9 h-9 rounded-lg bg-dark-700 border border-dark-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent-blue transition-all relative">
              <Bell size={16} />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent-red text-[8px] flex items-center justify-center text-white font-bold">3</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => onFilterChange(filter)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeFilter === filter
                  ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/20'
                  : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-600 hover:border-dark-500'
              }`}
            >
              {filter === 'ALL' ? '🌐 Tous' : filter === 'FOREX' ? '💱 Forex' : filter === 'CRYPTO' ? '₿ Crypto' : filter === 'INDICES' ? '📊 Indices' : filter === 'ACTIVE' ? '🔴 Actifs' : '💪 Forts'}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
