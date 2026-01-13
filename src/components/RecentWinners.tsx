'use client';

import { useStore } from '@/store/useStore';
import { formatAddress, formatPrice } from '@/lib/utils';
import { Trophy, TrendingUp, Clock } from 'lucide-react';
import { format } from 'date-fns';

export function RecentWinners() {
  const { recentWinners } = useStore();

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">Recent Winners</h3>
        </div>
      </div>

      <div className="space-y-3">
        {recentWinners.slice(0, 5).map((winner, index) => (
          <div
            key={winner.id}
            className="leaderboard-row p-4 rounded-xl bg-[var(--background)]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--accent-green)] flex items-center justify-center">
                      <span className="text-[8px] font-bold text-white">1</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{winner.displayName}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {formatAddress(winner.walletAddress)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[var(--accent-green)]">
                  +{formatPrice(winner.prizeAmount)}
                </p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  ${winner.stakePool} pool
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--card-border)]">
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Prediction</p>
                <p className="text-sm font-medium text-white">
                  {formatPrice(winner.prediction)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Actual</p>
                <p className="text-sm font-medium text-[var(--accent-cyan)]">
                  {formatPrice(winner.actualPrice)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Distance</p>
                <p className="text-sm font-medium text-[var(--accent-green)]">
                  ${winner.distance.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-2 text-xs text-[var(--muted-foreground)]">
              <Clock className="w-3 h-3" />
              <span>{format(winner.settlementTime, 'MMM d, h:mm a')}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 rounded-lg bg-[var(--background)] text-sm text-[var(--muted-foreground)] hover:text-white transition-colors">
        View All Winners
      </button>
    </div>
  );
}
