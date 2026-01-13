'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { formatPrice, formatPriceCompact, formatPercentage, cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export function PriceDisplay() {
  const { priceData } = useStore();
  const [prevPrice, setPrevPrice] = useState(priceData.price);
  const [priceDirection, setPriceDirection] = useState<'up' | 'down' | null>(null);

  useEffect(() => {
    if (priceData.price !== prevPrice) {
      setPriceDirection(priceData.price > prevPrice ? 'up' : 'down');
      setPrevPrice(priceData.price);

      const timeout = setTimeout(() => {
        setPriceDirection(null);
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [priceData.price, prevPrice]);

  const isPositive = priceData.changePercent24h >= 0;

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#9945FF] to-[#14F195] flex items-center justify-center">
            <span className="text-xl font-bold text-white">S</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Solana</h2>
            <span className="text-sm text-[var(--muted-foreground)]">SOL/USD</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[var(--accent-green)] pulse-live" />
          <span className="text-xs text-[var(--muted-foreground)]">LIVE</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              'text-4xl sm:text-5xl font-bold transition-colors duration-300',
              priceDirection === 'up' && 'text-[var(--accent-green)]',
              priceDirection === 'down' && 'text-[var(--accent-red)]',
              !priceDirection && 'text-white'
            )}
          >
            {formatPrice(priceData.price, 2)}
          </span>
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium',
              isPositive
                ? 'bg-[var(--accent-green)]/10 text-[var(--accent-green)]'
                : 'bg-[var(--accent-red)]/10 text-[var(--accent-red)]'
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{formatPercentage(priceData.changePercent24h)}</span>
          </div>
        </div>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          {isPositive ? '+' : ''}
          {formatPrice(priceData.change24h)} today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 rounded-xl bg-[var(--background)]">
          <p className="text-xs text-[var(--muted-foreground)] mb-1">24h High</p>
          <p className="text-sm font-semibold text-[var(--accent-green)]">
            {formatPrice(priceData.high24h)}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[var(--background)]">
          <p className="text-xs text-[var(--muted-foreground)] mb-1">24h Low</p>
          <p className="text-sm font-semibold text-[var(--accent-red)]">
            {formatPrice(priceData.low24h)}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[var(--background)]">
          <p className="text-xs text-[var(--muted-foreground)] mb-1">24h Volume</p>
          <p className="text-sm font-semibold text-white">
            {formatPriceCompact(priceData.volume24h)}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[var(--background)]">
          <p className="text-xs text-[var(--muted-foreground)] mb-1">Market Cap</p>
          <p className="text-sm font-semibold text-white">
            {formatPriceCompact(priceData.marketCap)}
          </p>
        </div>
      </div>
    </div>
  );
}
