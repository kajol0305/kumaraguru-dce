import React, { useEffect, useState } from 'react';

const TARGET = new Date('2027-02-09T09:00:00+05:30').getTime();

const remaining = () => {
  const ms = Math.max(0, TARGET - Date.now());
  return [
    ['Days', Math.floor(ms / 86_400_000)],
    ['Hours', Math.floor((ms % 86_400_000) / 3_600_000)],
    ['Minutes', Math.floor((ms % 3_600_000) / 60_000)],
    ['Seconds', Math.floor((ms % 60_000) / 1_000)],
  ] as const;
};

export const CountdownTimer: React.FC = () => {
  const [units, setUnits] = useState(remaining);

  useEffect(() => {
    const timer = window.setInterval(() => setUnits(remaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      role="timer"
      aria-label="Time left until the expo opens"
      className="inline-grid grid-cols-4 overflow-hidden rounded-2xl border border-white/15 bg-ink/70 backdrop-blur-md"
    >
      {units.map(([label, value], i) => (
        <div key={label} className={`px-4 py-3 text-center sm:px-7 ${i ? 'border-l border-white/15' : ''}`}>
          <div className="font-display text-4xl font-extrabold tabular-nums leading-none sm:text-5xl">
            {String(value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-xs text-white/70 sm:text-sm">{label}</div>
        </div>
      ))}
    </div>
  );
};
