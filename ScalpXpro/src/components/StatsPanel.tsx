import { Stats } from '../data/types';
import { TrendingUp, Target, Zap, BarChart3, Activity, Signal } from 'lucide-react';

interface StatsPanelProps {
  stats: Stats;
}

export function StatsPanel({ stats }: StatsPanelProps) {
  const statItems = [
    { label: 'Win Rate', value: `${stats.winRate}%`, icon: Target, color: 'text-accent-green', bg: 'bg-accent-green/10' },
    { label: 'Total Pips', value: `+${stats.totalPips.toLocaleString()}`, icon: TrendingUp, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10' },
    { label: 'Avg R:R', value: `1:${stats.avgRR}`, icon: BarChart3, color: 'text-accent-blue', bg: 'bg-accent-blue/10' },
    { label: 'Total Signals', value: stats.totalSignals.toLocaleString(), icon: Signal, color: 'text-accent-purple', bg: 'bg-accent-purple/10' },
    { label: "Today's Signals", value: stats.todaySignals.toString(), icon: Zap, color: 'text-accent-yellow', bg: 'bg-accent-yellow/10' },
    { label: 'Active Now', value: stats.activeSignals.toString(), icon: Activity, color: 'text-accent-green', bg: 'bg-accent-green/10' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {statItems.map((item) => (
        <div key={item.label} className="bg-dark-700 border border-dark-600 rounded-xl p-4 hover:border-dark-500 transition-all">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
              <item.icon className={item.color} size={16} />
            </div>
          </div>
          <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
          <div className="text-xs text-gray-500 mt-0.5">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
