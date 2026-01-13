'use client';

import { useStore } from '@/store/useStore';
import { useCountdown } from '@/hooks/useCountdown';
import { Clock, Lock, Trophy } from 'lucide-react';

export function CountdownTimer() {
  const { currentMarket } = useStore();
  const countdown = useCountdown(currentMarket?.settlementTime || null);

  const padNumber = (num: number): string => num.toString().padStart(2, '0');

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {countdown.isLocked ? (
            <Lock className="w-5 h-5 text-[var(--accent-red)]" />
          ) : (
            <Clock className="w-5 h-5 text-[var(--accent-cyan)]" />
          )}
          <h3 className="text-lg font-semibold text-white">
            {countdown.isExpired
              ? 'Settlement Complete'
              : countdown.isLocked
              ? 'Market Locked'
              : 'Next Settlement'}
          </h3>
        </div>
        {!countdown.isExpired && !countdown.isLocked && (
          <span className="text-xs text-[var(--muted-foreground)]">
            Locks in {countdown.minutes}:{padNumber(countdown.seconds - 10 * 60 < 0 ? 0 : countdown.seconds)}
          </span>
        )}
      </div>

      {/* Countdown Display */}
      <div className="flex justify-center gap-3 sm:gap-4">
        <div className="countdown-segment rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center min-w-[70px] sm:min-w-[80px]">
          <span className="text-2xl sm:text-4xl font-bold text-white font-mono">
            {padNumber(countdown.hours)}
          </span>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">HOURS</p>
        </div>
        <div className="flex items-center text-2xl text-[var(--muted-foreground)]">:</div>
        <div className="countdown-segment rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center min-w-[70px] sm:min-w-[80px]">
          <span className="text-2xl sm:text-4xl font-bold text-white font-mono">
            {padNumber(countdown.minutes)}
          </span>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">MINUTES</p>
        </div>
        <div className="flex items-center text-2xl text-[var(--muted-foreground)]">:</div>
        <div className="countdown-segment rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center min-w-[70px] sm:min-w-[80px]">
          <span className="text-2xl sm:text-4xl font-bold text-[var(--accent-cyan)] font-mono">
            {padNumber(countdown.seconds)}
          </span>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">SECONDS</p>
        </div>
      </div>

      {/* Status Message */}
      <div className="mt-4 text-center">
        {countdown.isExpired ? (
          <div className="flex items-center justify-center gap-2 text-[var(--accent-green)]">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-medium">Winner determined! New market starting soon...</span>
          </div>
        ) : countdown.isLocked ? (
          <p className="text-sm text-[var(--accent-red)]">
            Predictions are locked. Waiting for settlement...
          </p>
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            Submit your prediction before the market locks
          </p>
        )}
      </div>
    </div>
  );
}
