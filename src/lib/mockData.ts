import type { RecentWinner, Participant } from '@/types';

const mockWalletAddresses = [
  '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  '3Kz9gRKjhTKuTA6YPpGrLxjuTdvNqDDSeQFrvEQBzARm',
  'DYw8jCTfwHNRJhhmFcbXvVDTqWMEVFBX6ZKUmG5CNSKK',
  '5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1',
  'BQcdHdAQW1hczDbBi9hiegXAR7A98Q9jx3X3iBBBDiq4',
  '9aE476sH92Vz7DMPyq5WLPkT6hQEm5Vh8SqGTBEjLQqc',
  'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
  '2RtGg6fsFiiF1EQzHqbd66AhW7R5bWeQGpTbv2UMkCdW',
];

const mockDisplayNames = [
  'SolWhale',
  'CryptoKing',
  'MoonShot',
  'DiamondHands',
  'SOLdier',
  'PriceHunter',
  'ChartMaster',
  'TokenTrader',
];

export function generateMockParticipants(count: number, currentPrice: number): Participant[] {
  const participants: Participant[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const variance = (Math.random() - 0.5) * currentPrice * 0.1;
    participants.push({
      id: `participant-${i}`,
      walletAddress: mockWalletAddresses[i % mockWalletAddresses.length],
      displayName: mockDisplayNames[i % mockDisplayNames.length],
      prediction: Math.round((currentPrice + variance) * 100) / 100,
      submittedAt: new Date(now.getTime() - Math.random() * 3600000),
      editCount: Math.floor(Math.random() * 3),
    });
  }

  return participants;
}

export function generateMockRecentWinners(count: number): RecentWinner[] {
  const winners: RecentWinner[] = [];
  const now = new Date();
  const basePrice = 185;

  for (let i = 0; i < count; i++) {
    const actualPrice = basePrice + (Math.random() - 0.5) * 20;
    const prediction = actualPrice + (Math.random() - 0.5) * 2;
    const stakePool = [10, 20, 50][Math.floor(Math.random() * 3)];
    const participantCount = 5 + Math.floor(Math.random() * 20);

    winners.push({
      id: `winner-${i}`,
      walletAddress: mockWalletAddresses[i % mockWalletAddresses.length],
      displayName: mockDisplayNames[i % mockDisplayNames.length],
      prediction: Math.round(prediction * 100) / 100,
      actualPrice: Math.round(actualPrice * 100) / 100,
      distance: Math.abs(Math.round((prediction - actualPrice) * 100) / 100),
      prizeAmount: stakePool * participantCount * 0.95,
      stakePool,
      settlementTime: new Date(now.getTime() - (i + 1) * 3600000),
    });
  }

  return winners;
}

export const MOCK_CURRENT_PRICE = 186.42;
export const MOCK_PRICE_CHANGE_24H = 4.23;
export const MOCK_PRICE_CHANGE_PERCENT = 2.32;
export const MOCK_HIGH_24H = 189.15;
export const MOCK_LOW_24H = 180.22;
export const MOCK_VOLUME_24H = 2_150_000_000;
export const MOCK_MARKET_CAP = 87_500_000_000;
