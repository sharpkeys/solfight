'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

export function usePriceUpdates() {
  const { priceData, updatePrice, chartData } = useStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Simulate real-time price updates
    intervalRef.current = setInterval(() => {
      const currentPrice = priceData.price;
      const volatility = currentPrice * 0.001; // 0.1% volatility
      const change = (Math.random() - 0.5) * volatility;
      const newPrice = Math.round((currentPrice + change) * 100) / 100;
      updatePrice(newPrice);
    }, 2000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [priceData.price, updatePrice]);

  return { priceData, chartData };
}
