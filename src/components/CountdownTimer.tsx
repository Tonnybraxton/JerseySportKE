"use client";

import { useState, useEffect } from "react";

interface CountdownTimerProps {
  targetDate: string;
  label?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function CountdownTimer({
  targetDate,
  label,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(targetDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="text-center">
      {label && (
        <p className="text-sm text-gray-400 mb-3 tracking-wider">{label}</p>
      )}
      <div className="flex items-center justify-center gap-3">
        {[
          { value: timeLeft.days, label: "DAY" },
          { value: timeLeft.hours, label: "HR" },
          { value: timeLeft.minutes, label: "MIN" },
          { value: timeLeft.seconds, label: "SEC" },
        ].map((unit, i) => (
          <div key={unit.label} className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-bold tabular-nums">
                {pad(unit.value)}
              </span>
              <span className="text-[10px] tracking-widest text-gray-400 mt-1">
                {unit.label}
              </span>
            </div>
            {i < 3 && (
              <span className="text-2xl font-light text-gray-400 -mt-4">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
