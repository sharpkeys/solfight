'use client';

import { useStore } from '@/store/useStore';
import { formatAddress } from '@/lib/utils';
import { Wallet, LogOut, Swords } from 'lucide-react';

export function Header() {
  const { wallet, connectWallet, disconnectWallet } = useStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--card-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-cyan)] flex items-center justify-center">
              <Swords className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">SolFight</h1>
              <p className="text-xs text-[var(--muted-foreground)]">Predict. Compete. Win.</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-white hover:text-[var(--accent-cyan)] transition-colors">
              Markets
            </a>
            <a href="#" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-white transition-colors">
              Leaderboard
            </a>
            <a href="#" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-white transition-colors">
              My Predictions
            </a>
            <a href="#" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-white transition-colors">
              How It Works
            </a>
          </nav>

          {/* Wallet Connection */}
          {wallet.connected ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-white">{wallet.displayName}</p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {formatAddress(wallet.address || '')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)]">
                  <span className="text-sm font-medium text-[var(--accent-cyan)]">
                    {wallet.balance.toFixed(2)} SOL
                  </span>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="p-2 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent-red)] transition-colors"
                >
                  <LogOut className="w-4 h-4 text-[var(--muted-foreground)]" />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              className="flex items-center gap-2 px-4 py-2 rounded-xl btn-primary text-white font-medium"
            >
              <Wallet className="w-4 h-4" />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
