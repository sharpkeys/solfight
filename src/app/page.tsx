'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { usePriceUpdates } from '@/hooks/usePriceUpdates';
import {
  Header,
  PriceDisplay,
  PriceChart,
  CountdownTimer,
  PoolSelector,
  PredictionForm,
  ParticipantsList,
  RecentWinners,
  HowItWorks,
} from '@/components';
import { Zap, Shield, Users, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Total Players', value: '12,847', icon: Users },
  { label: 'Markets Settled', value: '8,432', icon: TrendingUp },
  { label: 'Prize Distributed', value: '$2.4M', icon: Zap },
  { label: 'Fair & Transparent', value: '100%', icon: Shield },
];

export default function Home() {
  const { initializeMarket } = useStore();
  usePriceUpdates();

  useEffect(() => {
    initializeMarket();
  }, [initializeMarket]);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-20 pb-12">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-purple)]/10 border border-[var(--accent-purple)]/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-green)] pulse-live" />
              <span className="text-sm text-[var(--accent-purple)]">Live Hourly Markets</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-white">Predict SOL Price.</span>
              <br />
              <span className="gradient-text">Win the Pool.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-8">
              The closest-price-wins tournament. Compete against other players every hour.
              No trading, no house edge — just pure prediction skill.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="card p-4">
                    <Icon className="w-5 h-5 text-[var(--accent-cyan)] mx-auto mb-2" />
                    <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Price & Chart */}
              <div className="lg:col-span-2 space-y-6">
                <PriceDisplay />
                <PriceChart />
                <HowItWorks />
              </div>

              {/* Right Column - Game Interface */}
              <div className="space-y-6">
                <CountdownTimer />
                <PoolSelector />
                <PredictionForm />
                <ParticipantsList />
              </div>
            </div>

            {/* Recent Winners Section */}
            <div className="mt-8">
              <RecentWinners />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--card-border)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-cyan)] flex items-center justify-center">
                <span className="text-sm font-bold text-white">SF</span>
              </div>
              <span className="text-sm font-semibold text-white">SolFight</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-white transition-colors">
                FAQ
              </a>
              <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-white transition-colors">
                Discord
              </a>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              © 2024 SolFight. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
