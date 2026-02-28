import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ALERTS = [
  { text: '🔥 Signal FORT détecté sur EUR/USD — Breakout haussier confirmé sur M5', type: 'hot' },
  { text: '⚡ BTC/USD atteint un niveau clé — Surveillance accrue recommandée', type: 'info' },
  { text: '🎯 3 signaux ont touché leur TP dans les 15 dernières minutes', type: 'success' },
  { text: '📊 Volatilité élevée attendue — Publication NFP dans 2h', type: 'warning' },
  { text: '💎 Session Londres ouverte — Meilleures opportunités Forex disponibles', type: 'info' },
];

export function AlertBanner() {
  const [currentAlert, setCurrentAlert] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlert(prev => (prev + 1) % ALERTS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  const alert = ALERTS[currentAlert];

  return (
    <div className={`mx-4 mt-4 rounded-xl border px-4 py-3 flex items-center justify-between gap-3 ${
      alert.type === 'hot' ? 'bg-accent-red/5 border-accent-red/20' :
      alert.type === 'success' ? 'bg-accent-green/5 border-accent-green/20' :
      alert.type === 'warning' ? 'bg-accent-yellow/5 border-accent-yellow/20' :
      'bg-accent-blue/5 border-accent-blue/20'
    }`}>
      <div className="flex items-center gap-2 text-sm text-gray-300">
        <span className="animate-pulse">📡</span>
        <span>{alert.text}</span>
      </div>
      <button onClick={() => setVisible(false)} className="text-gray-600 hover:text-white transition-colors">
        <X size={14} />
      </button>
    </div>
  );
}
