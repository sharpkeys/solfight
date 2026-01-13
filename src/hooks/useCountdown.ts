'use client';

import { useState, useEffect, useCallback } from 'react';
import { formatTimeRemaining } from '@/lib/utils';

interface CountdownResult {
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isExpired: boolean;
  isLocked: boolean;
}

export function useCountdown(
  settlementTime: Date | null,
  lockMinutesBefore: number = 10
): CountdownResult {
  const [timeRemaining, setTimeRemaining] = useState<CountdownResult>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalMs: 0,
    isExpired: false,
    isLocked: false,
  });

  const calculateTimeRemaining = useCallback(() => {
    if (!settlementTime) {
      return {
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalMs: 0,
        isExpired: true,
        isLocked: true,
      };
    }

    const now = Date.now();
    const settlement = settlementTime.getTime();
    const lockTime = settlement - lockMinutesBefore * 60 * 1000;
    const msUntilSettlement = settlement - now;
    const msUntilLock = lockTime - now;

    if (msUntilSettlement <= 0) {
      return {
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalMs: 0,
        isExpired: true,
        isLocked: true,
      };
    }

    const { hours, minutes, seconds } = formatTimeRemaining(msUntilSettlement);

    return {
      hours,
      minutes,
      seconds,
      totalMs: msUntilSettlement,
      isExpired: false,
      isLocked: msUntilLock <= 0,
    };
  }, [settlementTime, lockMinutesBefore]);

  useEffect(() => {
    setTimeRemaining(calculateTimeRemaining());

    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, [calculateTimeRemaining]);

  return timeRemaining;
}
