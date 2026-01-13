'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/store/useStore';

type TimeRange = '1H' | '4H' | '1D' | '1W';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ChartType = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SeriesType = any;

export function PriceChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ChartType>(null);
  const seriesRef = useRef<SeriesType>(null);
  const { chartData, priceData } = useStore();
  const [timeRange, setTimeRange] = useState<TimeRange>('1D');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initChart = async () => {
      if (!chartContainerRef.current) return;

      const lc = await import('lightweight-charts');

      if (chartRef.current) {
        chartRef.current.remove();
      }

      const chart = lc.createChart(chartContainerRef.current, {
        layout: {
          background: { type: lc.ColorType.Solid, color: 'transparent' },
          textColor: '#9ca3af',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        },
        grid: {
          vertLines: { color: 'rgba(30, 32, 40, 0.5)' },
          horzLines: { color: 'rgba(30, 32, 40, 0.5)' },
        },
        crosshair: {
          mode: lc.CrosshairMode.Normal,
          vertLine: {
            color: 'rgba(153, 69, 255, 0.5)',
            width: 1,
            style: lc.LineStyle.Dashed,
          },
          horzLine: {
            color: 'rgba(153, 69, 255, 0.5)',
            width: 1,
            style: lc.LineStyle.Dashed,
          },
        },
        rightPriceScale: {
          borderColor: 'rgba(30, 32, 40, 0.8)',
          scaleMargins: {
            top: 0.1,
            bottom: 0.1,
          },
        },
        timeScale: {
          borderColor: 'rgba(30, 32, 40, 0.8)',
          timeVisible: true,
          secondsVisible: false,
        },
        handleScroll: {
          mouseWheel: true,
          pressedMouseMove: true,
          horzTouchDrag: true,
          vertTouchDrag: false,
        },
        handleScale: {
          axisPressedMouseMove: true,
          mouseWheel: true,
          pinch: true,
        },
      });

      // Use the CandlestickSeries constructor for v5
      const candlestickSeries = chart.addSeries(lc.CandlestickSeries, {
        upColor: '#00dc82',
        downColor: '#ff4757',
        borderUpColor: '#00dc82',
        borderDownColor: '#ff4757',
        wickUpColor: '#00dc82',
        wickDownColor: '#ff4757',
      });

      chartRef.current = chart;
      seriesRef.current = candlestickSeries;

      // Filter data based on time range
      const now = Date.now() / 1000;
      const ranges: Record<TimeRange, number> = {
        '1H': 60 * 60,
        '4H': 4 * 60 * 60,
        '1D': 24 * 60 * 60,
        '1W': 7 * 24 * 60 * 60,
      };

      const filteredData = chartData
        .filter(d => d.time > now - ranges[timeRange])
        .map(d => ({
          time: d.time as unknown,
          open: d.open,
          high: d.high,
          low: d.low,
          close: d.close,
        }));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      candlestickSeries.setData(filteredData as any);

      chart.timeScale().fitContent();

      // Handle resize
      const handleResize = () => {
        if (chartContainerRef.current && chartRef.current) {
          chartRef.current.applyOptions({
            width: chartContainerRef.current.clientWidth,
            height: chartContainerRef.current.clientHeight,
          });
        }
      };

      window.addEventListener('resize', handleResize);
      handleResize();

      setIsLoading(false);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (chartRef.current) {
          chartRef.current.remove();
          chartRef.current = null;
        }
      };
    };

    initChart();
  }, [chartData, timeRange]);

  // Update chart with live price
  useEffect(() => {
    if (seriesRef.current && chartData.length > 0) {
      const lastCandle = chartData[chartData.length - 1];
      const updatedCandle = {
        time: lastCandle.time,
        open: lastCandle.open,
        close: priceData.price,
        high: Math.max(lastCandle.high, priceData.price),
        low: Math.min(lastCandle.low, priceData.price),
      };
      seriesRef.current.update(updatedCandle);
    }
  }, [priceData.price, chartData]);

  return (
    <div className="card p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-white">Price Chart</h3>
        <div className="flex items-center gap-2">
          {(['1H', '4H', '1D', '1W'] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-[var(--accent-purple)] text-white'
                  : 'bg-[var(--background)] text-[var(--muted-foreground)] hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--card-bg)]">
            <div className="w-8 h-8 border-2 border-[var(--accent-purple)] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        <div
          ref={chartContainerRef}
          className="w-full h-[300px] sm:h-[400px]"
        />
      </div>
    </div>
  );
}
