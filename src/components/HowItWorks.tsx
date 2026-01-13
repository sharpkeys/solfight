'use client';

import { Target, Clock, Trophy, Coins } from 'lucide-react';

const steps = [
  {
    icon: Coins,
    title: 'Choose Your Pool',
    description: 'Select a stake amount ($10, $20, or $50) to enter the hourly prediction market.',
    color: 'var(--accent-purple)',
  },
  {
    icon: Target,
    title: 'Make Your Prediction',
    description: 'Predict the exact SOL price at the next hourly settlement. Be as precise as possible!',
    color: 'var(--accent-cyan)',
  },
  {
    icon: Clock,
    title: 'Wait for Settlement',
    description: 'Markets lock 10 minutes before settlement. No edits allowed after lock time.',
    color: 'var(--accent-green)',
  },
  {
    icon: Trophy,
    title: 'Closest Wins',
    description: 'The player with the smallest distance from the actual price wins the entire pool!',
    color: '#ffd700',
  },
];

export function HowItWorks() {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-white mb-6">How SolFight Works</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(50%+24px)] w-[calc(100%-48px)] h-[2px] bg-[var(--card-border)]" />
              )}

              <div className="flex flex-col items-center text-center">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${step.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: step.color }} />
                </div>
                <div className="mb-1">
                  <span className="text-xs font-medium text-[var(--muted-foreground)]">
                    Step {index + 1}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">{step.title}</h4>
                <p className="text-xs text-[var(--muted-foreground)]">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rules Summary */}
      <div className="mt-6 p-4 rounded-xl bg-[var(--background)]">
        <h4 className="text-sm font-semibold text-white mb-2">Key Rules</h4>
        <ul className="space-y-1 text-xs text-[var(--muted-foreground)]">
          <li>• One prediction per player per pool</li>
          <li>• Predictions are hidden from other players</li>
          <li>• You can edit your prediction before lock (fees apply)</li>
          <li>• Ties split the prize pool equally</li>
          <li>• 5% platform fee on all prize pools</li>
        </ul>
      </div>
    </div>
  );
}
