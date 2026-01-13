export function formatPrice(price: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(price);
}

export function formatPriceCompact(price: number): string {
  if (price >= 1e9) {
    return `$${(price / 1e9).toFixed(2)}B`;
  }
  if (price >= 1e6) {
    return `$${(price / 1e6).toFixed(2)}M`;
  }
  if (price >= 1e3) {
    return `$${(price / 1e3).toFixed(2)}K`;
  }
  return formatPrice(price);
}

export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatAddress(address: string): string {
  if (address.length <= 10) return address;
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

export function formatTimeRemaining(ms: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

export function getNextHourSettlement(): Date {
  const now = new Date();
  const next = new Date(now);
  next.setHours(next.getHours() + 1, 0, 0, 0);
  return next;
}

export function getLockTime(settlementTime: Date): Date {
  const lockTime = new Date(settlementTime);
  lockTime.setMinutes(lockTime.getMinutes() - 10);
  return lockTime;
}

export function isMarketLocked(settlementTime: Date): boolean {
  const lockTime = getLockTime(settlementTime);
  return new Date() >= lockTime;
}

export function isMarketSettled(settlementTime: Date): boolean {
  return new Date() >= settlementTime;
}

export function calculateDistance(prediction: number, actual: number): number {
  return Math.abs(prediction - actual);
}

export function determineWinner(
  participants: { id: string; prediction: number }[],
  actualPrice: number
): { id: string; prediction: number; distance: number }[] {
  if (participants.length === 0) return [];

  const withDistance = participants.map((p) => ({
    ...p,
    distance: calculateDistance(p.prediction, actualPrice),
  }));

  withDistance.sort((a, b) => a.distance - b.distance);

  const minDistance = withDistance[0].distance;
  return withDistance.filter((p) => p.distance === minDistance);
}

export function generateMockChartData(
  basePrice: number,
  points: number = 100
): { time: number; open: number; high: number; low: number; close: number }[] {
  const data: { time: number; open: number; high: number; low: number; close: number }[] = [];
  const now = Date.now();
  const interval = 60 * 60 * 1000; // 1 hour
  let price = basePrice * 0.9;

  for (let i = points; i > 0; i--) {
    const time = now - i * interval;
    const volatility = basePrice * 0.02;
    const change = (Math.random() - 0.5) * volatility;
    const open = price;
    price = price + change + (basePrice - price) * 0.01;
    const close = price;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;

    data.push({
      time: Math.floor(time / 1000),
      open,
      high,
      low,
      close,
    });
  }

  return data;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
