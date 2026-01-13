export interface PriceData {
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCap: number;
  lastUpdated: Date;
}

export interface ChartDataPoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface Market {
  id: string;
  settlementTime: Date;
  lockTime: Date;
  status: 'open' | 'locked' | 'settled';
  finalPrice?: number;
  submarkets: Submarket[];
}

export interface Submarket {
  id: string;
  marketId: string;
  stakeAmount: number;
  participants: Participant[];
  prizePool: number;
  winner?: Participant;
  status: 'open' | 'locked' | 'settled';
}

export interface Participant {
  id: string;
  walletAddress: string;
  displayName: string;
  prediction: number;
  submittedAt: Date;
  editCount: number;
  distance?: number;
  isWinner?: boolean;
}

export interface UserPrediction {
  submarketId: string;
  stakeAmount: number;
  prediction: number;
  submittedAt: Date;
  editCount: number;
}

export interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
  displayName: string | null;
}

export interface RecentWinner {
  id: string;
  walletAddress: string;
  displayName: string;
  prediction: number;
  actualPrice: number;
  distance: number;
  prizeAmount: number;
  stakePool: number;
  settlementTime: Date;
}
