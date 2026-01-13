'use client';

import { useStore } from '@/store/useStore';
import { formatAddress, formatPrice, cn } from '@/lib/utils';
import { Users, Eye, EyeOff } from 'lucide-react';

export function ParticipantsList() {
  const { selectedSubmarket, wallet } = useStore();

  if (!selectedSubmarket) {
    return null;
  }

  const { participants } = selectedSubmarket;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[var(--accent-purple)]" />
          <h3 className="text-lg font-semibold text-white">Participants</h3>
        </div>
        <span className="text-sm text-[var(--muted-foreground)]">
          {participants.length} players
        </span>
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        {participants.map((participant, index) => {
          const isCurrentUser = wallet.address === participant.walletAddress;

          return (
            <div
              key={participant.id}
              className={cn(
                'flex items-center justify-between p-3 rounded-xl transition-colors',
                isCurrentUser
                  ? 'bg-[var(--accent-purple)]/10 border border-[var(--accent-purple)]/20'
                  : 'bg-[var(--background)] hover:bg-[var(--card-border)]/50'
              )}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-cyan)] flex items-center justify-center">
                  <span className="text-xs font-bold text-white">
                    {participant.displayName[0]}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white flex items-center gap-1">
                    {participant.displayName}
                    {isCurrentUser && (
                      <span className="text-xs text-[var(--accent-cyan)]">(you)</span>
                    )}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {formatAddress(participant.walletAddress)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Hidden prediction indicator */}
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--card-border)]">
                  <EyeOff className="w-3 h-3 text-[var(--muted-foreground)]" />
                  <span className="text-xs text-[var(--muted-foreground)]">Hidden</span>
                </div>
              </div>
            </div>
          );
        })}

        {participants.length === 0 && (
          <div className="text-center py-8">
            <Users className="w-8 h-8 text-[var(--muted-foreground)] mx-auto mb-2" />
            <p className="text-sm text-[var(--muted-foreground)]">
              No participants yet. Be the first to join!
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[var(--background)]">
        <div className="flex items-center gap-2">
          <EyeOff className="w-4 h-4 text-[var(--accent-purple)]" />
          <p className="text-xs text-[var(--muted-foreground)]">
            All predictions are hidden until settlement
          </p>
        </div>
      </div>
    </div>
  );
}
