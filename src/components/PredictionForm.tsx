'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { useCountdown } from '@/hooks/useCountdown';
import { formatPrice, cn } from '@/lib/utils';
import { Target, Edit3, AlertCircle, Check, Loader2 } from 'lucide-react';

export function PredictionForm() {
  const {
    wallet,
    priceData,
    currentMarket,
    selectedSubmarket,
    selectedStakeAmount,
    currentPrediction,
    userPredictions,
    setPrediction,
    submitPrediction,
    editPrediction,
    connectWallet,
  } = useStore();

  const countdown = useCountdown(currentMarket?.settlementTime || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const existingPrediction = userPredictions.find(
    (p) => p.submarketId === selectedSubmarket?.id
  );

  const handleSubmit = async () => {
    if (!currentPrediction || countdown.isLocked) return;

    setIsSubmitting(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (existingPrediction) {
      editPrediction(currentPrediction);
    } else {
      submitPrediction();
    }

    setIsSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const setCurrentPrice = () => {
    setPrediction(priceData.price.toFixed(2));
  };

  const adjustPrediction = (delta: number) => {
    const current = parseFloat(currentPrediction) || priceData.price;
    setPrediction((current + delta).toFixed(2));
  };

  // Pre-fill with existing prediction when switching pools
  useEffect(() => {
    if (existingPrediction) {
      setPrediction(existingPrediction.prediction.toString());
    } else {
      setPrediction('');
    }
  }, [selectedSubmarket?.id, existingPrediction, setPrediction]);

  if (!wallet.connected) {
    return (
      <div className="card p-6">
        <div className="text-center py-8">
          <Target className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Make Your Prediction</h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-4">
            Connect your wallet to enter the prediction market
          </p>
          <button
            onClick={connectWallet}
            className="btn-primary px-6 py-3 rounded-xl text-white font-medium"
          >
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  if (countdown.isLocked) {
    return (
      <div className="card p-6">
        <div className="text-center py-8">
          <AlertCircle className="w-12 h-12 text-[var(--accent-red)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Market Locked</h3>
          <p className="text-sm text-[var(--muted-foreground)]">
            Predictions are locked. Wait for the next hourly market.
          </p>
          {existingPrediction && (
            <div className="mt-4 p-4 rounded-xl bg-[var(--background)]">
              <p className="text-xs text-[var(--muted-foreground)] mb-1">Your Prediction</p>
              <p className="text-2xl font-bold text-[var(--accent-cyan)]">
                {formatPrice(existingPrediction.prediction)}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">
          {existingPrediction ? 'Edit Prediction' : 'Enter Prediction'}
        </h3>
        <span className="text-sm text-[var(--accent-cyan)]">
          ${selectedStakeAmount} Pool
        </span>
      </div>

      {/* Existing Prediction Notice */}
      {existingPrediction && (
        <div className="mb-4 p-3 rounded-lg bg-[var(--accent-purple)]/10 border border-[var(--accent-purple)]/20">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-[var(--accent-purple)]" />
            <span className="text-sm text-[var(--accent-purple)]">
              You have an active prediction: {formatPrice(existingPrediction.prediction)}
            </span>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">
            Edits: {existingPrediction.editCount} (each edit incurs a fee)
          </p>
        </div>
      )}

      {/* Price Input */}
      <div className="mb-4">
        <label className="text-sm text-[var(--muted-foreground)] mb-2 block">
          Your SOL Price Prediction (USD)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[var(--muted-foreground)]">
            $
          </span>
          <input
            type="number"
            step="0.01"
            value={currentPrediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder={priceData.price.toFixed(2)}
            className="price-input w-full pl-10 pr-4 py-4 text-2xl font-bold text-white"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={setCurrentPrice}
          className="px-3 py-1.5 rounded-lg bg-[var(--background)] text-sm text-[var(--muted-foreground)] hover:text-white transition-colors"
        >
          Current Price
        </button>
        <button
          onClick={() => adjustPrediction(-1)}
          className="px-3 py-1.5 rounded-lg bg-[var(--background)] text-sm text-[var(--accent-red)] hover:bg-[var(--accent-red)]/10 transition-colors"
        >
          -$1.00
        </button>
        <button
          onClick={() => adjustPrediction(-0.5)}
          className="px-3 py-1.5 rounded-lg bg-[var(--background)] text-sm text-[var(--accent-red)] hover:bg-[var(--accent-red)]/10 transition-colors"
        >
          -$0.50
        </button>
        <button
          onClick={() => adjustPrediction(0.5)}
          className="px-3 py-1.5 rounded-lg bg-[var(--background)] text-sm text-[var(--accent-green)] hover:bg-[var(--accent-green)]/10 transition-colors"
        >
          +$0.50
        </button>
        <button
          onClick={() => adjustPrediction(1)}
          className="px-3 py-1.5 rounded-lg bg-[var(--background)] text-sm text-[var(--accent-green)] hover:bg-[var(--accent-green)]/10 transition-colors"
        >
          +$1.00
        </button>
      </div>

      {/* Distance Preview */}
      {currentPrediction && (
        <div className="mb-4 p-3 rounded-lg bg-[var(--background)]">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--muted-foreground)]">
              Distance from current price:
            </span>
            <span
              className={cn(
                'text-sm font-medium',
                Math.abs(parseFloat(currentPrediction) - priceData.price) < 1
                  ? 'text-[var(--accent-green)]'
                  : 'text-[var(--accent-cyan)]'
              )}
            >
              {formatPrice(Math.abs(parseFloat(currentPrediction) - priceData.price))}
            </span>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!currentPrediction || isSubmitting}
        className={cn(
          'w-full py-4 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2',
          showSuccess
            ? 'bg-[var(--accent-green)]'
            : 'btn-primary',
          (!currentPrediction || isSubmitting) && 'opacity-50 cursor-not-allowed'
        )}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Processing...</span>
          </>
        ) : showSuccess ? (
          <>
            <Check className="w-5 h-5" />
            <span>Prediction Submitted!</span>
          </>
        ) : (
          <>
            <Target className="w-5 h-5" />
            <span>
              {existingPrediction ? 'Update Prediction' : `Submit Prediction ($${selectedStakeAmount})`}
            </span>
          </>
        )}
      </button>

      {/* Fee Notice */}
      <p className="text-xs text-[var(--muted-foreground)] text-center mt-3">
        Entry fee: ${selectedStakeAmount} USDC + network fees
      </p>
    </div>
  );
}
