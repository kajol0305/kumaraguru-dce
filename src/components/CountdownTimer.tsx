import React, { useEffect, useState } from 'react';

interface CountdownState {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date('2027-02-09T09:00:00+05:30');

function getRemainingTime(): CountdownState {
  const now = new Date();
  if (now.getTime() >= TARGET_DATE.getTime()) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let months =
    (TARGET_DATE.getFullYear() - now.getFullYear()) * 12 +
    (TARGET_DATE.getMonth() - now.getMonth());

  const makeAnchor = (m: number) => {
    const d = new Date(now.getTime());
    const origDay = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + m);
    const maxDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(origDay, maxDaysInMonth));
    return d;
  };

  let anchor = makeAnchor(months);
  if (anchor.getTime() > TARGET_DATE.getTime()) {
    months = Math.max(0, months - 1);
    anchor = makeAnchor(months);
  }

  const diffMs = Math.max(0, TARGET_DATE.getTime() - anchor.getTime());
  const days = Math.floor(diffMs / 86_400_000);
  const hours = Math.floor((diffMs % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diffMs % 3_600_000) / 60_000);
  const seconds = Math.floor((diffMs % 60_000) / 1_000);

  return { months, days, hours, minutes, seconds };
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
    { label: 'MONTHS', value: pad2(timeLeft.months) },
    { label: 'DAYS', value: pad2(timeLeft.days) },
    { label: 'HOURS', value: pad2(timeLeft.hours) },
    { label: 'MINUTES', value: pad2(timeLeft.minutes) },
    { label: 'SECONDS', value: pad2(timeLeft.seconds) },
  ];

  return (
    <div className="inline-block w-full max-w-xl mx-auto">
      <div className="relative rounded-2xl bg-black/55 backdrop-blur-md border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Top subtle crimson glow bar matching DCE palette */}
        <div
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#cc332e] to-transparent"
          aria-hidden="true"
        />

        <div className="grid grid-cols-5 divide-x divide-white/15 py-3 sm:py-4">
          {units.map((u) => (
            <div key={u.label} className="px-1 sm:px-4 text-center min-w-0">
              <div className="text-lg sm:text-3xl font-black tracking-tight text-[#ffffff] tabular-nums leading-none">
                {u.value}
              </div>
              <div className="mt-1.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.18em] text-white/65 truncate">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
