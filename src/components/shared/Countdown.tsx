"use client";

import { useState, useEffect } from 'react';

const calculateTimeLeft = (targetDate: Date) => {
  const difference = +targetDate - +new Date();
  let timeLeft = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  }

  return timeLeft;
};

export function Countdown() {
  const [targetDate] = useState(new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000)); // 15 days from now
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Initial calculation
    setTimeLeft(calculateTimeLeft(targetDate));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!isMounted) {
    return (
      <div className="flex justify-center gap-4 md:gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex flex-col items-center p-4 md:p-6 bg-primary/10 rounded-lg w-24 md:w-32">
             <div className="font-headline text-3xl md:text-5xl font-bold text-primary tracking-wider mb-2">--</div>
            <div className="text-sm uppercase text-muted-foreground tracking-widest">--</div>
          </div>
        ))}
      </div>
    );
  }

  const timerComponents = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-4 md:gap-8">
      {timerComponents.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center p-4 md:p-6 bg-card rounded-lg shadow-md w-24 md:w-32">
          <div className="font-headline text-3xl md:text-5xl font-bold text-primary tracking-wider mb-2">
            {String(value).padStart(2, '0')}
          </div>
          <div className="text-sm uppercase text-muted-foreground tracking-widest">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
