import React, { useEffect, useState } from 'react';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date('2027-02-09T09:00:00+05:30');

function getRemainingTime(): CountdownState {
  const diffMs = Math.max(0, TARGET_DATE.getTime() - Date.now());
  const days = Math.floor(diffMs / 86_400_000);
  const hours = Math.floor((diffMs % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diffMs % 3_600_000) / 60_000);
  const seconds = Math.floor((diffMs % 60_000) / 1_000);
  return { days, hours, minutes, seconds };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => getRemainingTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getRemainingTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: pad2(timeLeft.days) },
    { label: 'HOURS', value: pad2(timeLeft.hours) },
    { label: 'MINUTES', value: pad2(timeLeft.minutes) },
    { label: 'SECONDS', value: pad2(timeLeft.seconds) },
  ];

  return (
    <div className="inline-block w-full max-w-lg mx-auto">
      <div className="relative rounded-2xl bg-black/55 backdrop-blur-md border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.45)] overflow-hidden">
        <div
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#cc332e] to-transparent"
          aria-hidden="true"
        />

        <div className="grid grid-cols-4 divide-x divide-white/15 py-3 sm:py-4">
          {units.map((u) => (
            <div key={u.label} className="px-2 sm:px-5 text-center min-w-0">
              <div className="text-xl sm:text-3xl font-black tracking-tight text-[#ffffff] tabular-nums leading-none">
                {u.value}
              </div>
              <div className="mt-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white/65 truncate">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
