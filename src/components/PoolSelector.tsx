'use client';

import { useStore } from '@/store/useStore';
import { formatPrice, cn } from '@/lib/utils';
import { Users, DollarSign, Trophy } from 'lucide-react';

const POOLS = [
  { amount: 10, label: 'Starter', color: 'from-blue-500 to-blue-600' },
  { amount: 20, label: 'Standard', color: 'from-purple-500 to-purple-600' },
  { amount: 50, label: 'Pro', color: 'from-amber-500 to-amber-600' },
];

export function PoolSelector() {
  const { currentMarket, selectedStakeAmount, selectStakeAmount } = useStore();

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Select Pool</h3>
        <span className="text-xs text-[var(--muted-foreground)]">Entry Fee</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {POOLS.map((pool) => {
          const submarket = currentMarket?.submarkets.find(
            (s) => s.stakeAmount === pool.amount
          );
          const isSelected = selectedStakeAmount === pool.amount;

          return (
            <button
              key={pool.amount}
              onClick={() => selectStakeAmount(pool.amount)}
              className={cn(
                'pool-card card p-4 text-left relative overflow-hidden',
                isSelected && 'selected'
              )}
            >
              {/* Background Gradient */}
              <div
                className={cn(
                  'absolute inset-0 opacity-0 transition-opacity bg-gradient-to-br',
                  pool.color,
                  isSelected && 'opacity-10'
                )}
              />

              {/* Content */}
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[var(--muted-foreground)] uppercase">
                    {pool.label}
                  </span>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]">
                      Selected
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-2xl font-bold text-white">${pool.amount}</span>
                  <span className="text-sm text-[var(--muted-foreground)]">USDC</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-[var(--muted-foreground)]" />
                    <span className="text-[var(--muted-foreground)]">
                      {submarket?.participants.length || 0} players
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Trophy className="w-4 h-4 text-[var(--accent-cyan)]" />
                    <span className="text-[var(--accent-cyan)] font-medium">
                      {formatPrice(submarket?.prizePool || 0)} pool
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pool Info */}
      <div className="mt-4 p-3 rounded-lg bg-[var(--background)]">
        <p className="text-xs text-[var(--muted-foreground)]">
          <span className="text-[var(--accent-purple)]">5% platform fee</span> is deducted from the prize pool.
          Winner takes all (or split in case of tie).
        </p>
      </div>
    </div>
  );
}
