import { create } from 'zustand';
import type { PriceData, Market, Submarket, UserPrediction, WalletState, RecentWinner } from '@/types';
import { getNextHourSettlement, getLockTime, generateMockChartData } from '@/lib/utils';
import {
  generateMockParticipants,
  generateMockRecentWinners,
  MOCK_CURRENT_PRICE,
  MOCK_PRICE_CHANGE_24H,
  MOCK_PRICE_CHANGE_PERCENT,
  MOCK_HIGH_24H,
  MOCK_LOW_24H,
  MOCK_VOLUME_24H,
  MOCK_MARKET_CAP,
} from '@/lib/mockData';

interface SolFightStore {
  // Price Data
  priceData: PriceData;
  chartData: { time: number; open: number; high: number; low: number; close: number }[];
  isLoading: boolean;

  // Market Data
  currentMarket: Market | null;
  selectedSubmarket: Submarket | null;
  selectedStakeAmount: number;

  // User State
  wallet: WalletState;
  userPredictions: UserPrediction[];
  currentPrediction: string;

  // Recent Winners
  recentWinners: RecentWinner[];

  // Actions
  updatePrice: (price: number) => void;
  selectStakeAmount: (amount: number) => void;
  setPrediction: (prediction: string) => void;
  submitPrediction: () => void;
  editPrediction: (prediction: string) => void;
  connectWallet: () => void;
  disconnectWallet: () => void;
  initializeMarket: () => void;
}

const createInitialMarket = (): Market => {
  const settlementTime = getNextHourSettlement();
  const lockTime = getLockTime(settlementTime);
  const marketId = `market-${settlementTime.getTime()}`;

  return {
    id: marketId,
    settlementTime,
    lockTime,
    status: 'open',
    submarkets: [
      {
        id: `${marketId}-10`,
        marketId,
        stakeAmount: 10,
        participants: generateMockParticipants(8, MOCK_CURRENT_PRICE),
        prizePool: 80,
        status: 'open',
      },
      {
        id: `${marketId}-20`,
        marketId,
        stakeAmount: 20,
        participants: generateMockParticipants(12, MOCK_CURRENT_PRICE),
        prizePool: 240,
        status: 'open',
      },
      {
        id: `${marketId}-50`,
        marketId,
        stakeAmount: 50,
        participants: generateMockParticipants(6, MOCK_CURRENT_PRICE),
        prizePool: 300,
        status: 'open',
      },
    ],
  };
};

export const useStore = create<SolFightStore>((set, get) => ({
  // Initial Price Data
  priceData: {
    price: MOCK_CURRENT_PRICE,
    change24h: MOCK_PRICE_CHANGE_24H,
    changePercent24h: MOCK_PRICE_CHANGE_PERCENT,
    high24h: MOCK_HIGH_24H,
    low24h: MOCK_LOW_24H,
    volume24h: MOCK_VOLUME_24H,
    marketCap: MOCK_MARKET_CAP,
    lastUpdated: new Date(),
  },
  chartData: generateMockChartData(MOCK_CURRENT_PRICE, 168),
  isLoading: false,

  // Market Data
  currentMarket: null,
  selectedSubmarket: null,
  selectedStakeAmount: 10,

  // User State
  wallet: {
    connected: false,
    address: null,
    balance: 0,
    displayName: null,
  },
  userPredictions: [],
  currentPrediction: '',

  // Recent Winners
  recentWinners: generateMockRecentWinners(10),

  // Actions
  updatePrice: (price: number) => {
    set((state) => ({
      priceData: {
        ...state.priceData,
        price,
        change24h: price - (state.priceData.price - state.priceData.change24h),
        changePercent24h: ((price - (state.priceData.price - state.priceData.change24h)) / (state.priceData.price - state.priceData.change24h)) * 100,
        lastUpdated: new Date(),
      },
    }));
  },

  selectStakeAmount: (amount: number) => {
    const market = get().currentMarket;
    const submarket = market?.submarkets.find(s => s.stakeAmount === amount) || null;
    set({
      selectedStakeAmount: amount,
      selectedSubmarket: submarket,
    });
  },

  setPrediction: (prediction: string) => {
    set({ currentPrediction: prediction });
  },

  submitPrediction: () => {
    const { wallet, currentPrediction, selectedStakeAmount, selectedSubmarket, currentMarket } = get();

    if (!wallet.connected || !currentPrediction || !selectedSubmarket || !currentMarket) {
      return;
    }

    const prediction: UserPrediction = {
      submarketId: selectedSubmarket.id,
      stakeAmount: selectedStakeAmount,
      prediction: parseFloat(currentPrediction),
      submittedAt: new Date(),
      editCount: 0,
    };

    set((state) => ({
      userPredictions: [...state.userPredictions, prediction],
      currentPrediction: '',
    }));
  },

  editPrediction: (prediction: string) => {
    const { selectedSubmarket, userPredictions } = get();

    if (!selectedSubmarket) return;

    set((state) => ({
      userPredictions: state.userPredictions.map(p =>
        p.submarketId === selectedSubmarket.id
          ? { ...p, prediction: parseFloat(prediction), editCount: p.editCount + 1, submittedAt: new Date() }
          : p
      ),
    }));
  },

  connectWallet: () => {
    // Mock wallet connection
    set({
      wallet: {
        connected: true,
        address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
        balance: 125.5,
        displayName: 'Player1',
      },
    });
  },

  disconnectWallet: () => {
    set({
      wallet: {
        connected: false,
        address: null,
        balance: 0,
        displayName: null,
      },
      userPredictions: [],
    });
  },

  initializeMarket: () => {
    const market = createInitialMarket();
    const submarket = market.submarkets[0];
    set({
      currentMarket: market,
      selectedSubmarket: submarket,
    });
  },
}));
