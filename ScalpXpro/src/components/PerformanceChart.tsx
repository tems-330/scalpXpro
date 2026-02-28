import { useMemo } from 'react';

export function PerformanceChart() {
  const data = useMemo(() => {
    const points: number[] = [];
    let value = 1000;
    for (let i = 0; i < 60; i++) {
      value += (Math.random() - 0.35) * 50;
      value = Math.max(800, value);
      points.push(value);
    }
    return points;
  }, []);

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 500;
  const height = 120;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * (height - 10) - 5;
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'];

  return (
    <div className="bg-dark-700 border border-dark-600 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">Performance Cumulée</h3>
          <p className="text-xs text-gray-500">30 derniers jours</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-accent-green">+{(data[data.length - 1] - data[0]).toFixed(0)} pips</div>
          <div className="text-xs text-accent-green">+{(((data[data.length - 1] - data[0]) / data[0]) * 100).toFixed(1)}%</div>
        </div>
      </div>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="overflow-visible">
        <defs>
          <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2979ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2979ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#perfGrad)" />
        <polyline points={points} fill="none" stroke="#2979ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex justify-between mt-2 text-[10px] text-gray-600">
        {months.map(m => <span key={m}>{m}</span>)}
      </div>
    </div>
  );
}
