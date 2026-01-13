# SolFight

Real-time, peer-to-peer price-prediction game built around Solana (SOL).

## Overview

SolFight introduces a "closest-price-wins" tournament model where users compete directly against each other by predicting the exact future price of an asset.

## Features

- **Real-time Price Tracking** - Live SOL/USD price display with 24h stats
- **Interactive Price Chart** - TradingView-style candlestick charts
- **Hourly Markets** - Independent hourly prediction rounds
- **Stake Pools** - $10, $20, and $50 submarkets
- **Hidden Predictions** - All predictions hidden until settlement
- **Live Countdown** - Countdown to settlement with lock indicator
- **Recent Winners** - View past winners and their predictions

## How It Works

1. **Choose Your Pool** - Select a stake amount ($10, $20, or $50)
2. **Make Your Prediction** - Predict the exact SOL price at settlement
3. **Wait for Settlement** - Markets lock 10 minutes before settlement
4. **Closest Wins** - The player with the smallest distance wins the pool!

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Lightweight Charts
- **Animations**: Framer Motion

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
│   ├── Header.tsx
│   ├── PriceDisplay.tsx
│   ├── PriceChart.tsx
│   ├── CountdownTimer.tsx
│   ├── PoolSelector.tsx
│   ├── PredictionForm.tsx
│   ├── ParticipantsList.tsx
│   ├── RecentWinners.tsx
│   └── HowItWorks.tsx
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── store/            # Zustand store
└── types/            # TypeScript types
```

## Revenue Model

SolFight generates revenue through:
- Entry transaction fees
- Prediction edit fees
- 5% platform fee on prize pools

## License

MIT
