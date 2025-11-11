import { createChart, CandlestickSeries, createSeriesMarkers } from 'lightweight-charts';
import type { Fill } from './types';
import { candlestickData } from './data';

export function initializeChart(container: HTMLElement, fills: Fill[]) {
  container.innerHTML = '';

  const chart = createChart(container, {
    width: container.clientWidth,
    height: 400,
    layout: {
      background: { color: '#1e1e1e' },
      textColor: '#d1d4dc',
    },
    grid: {
      vertLines: { color: '#2b2b2b' },
      horzLines: { color: '#2b2b2b' },
    },
    crosshair: {
      mode: 0, // Normal mode - crosshair moves freely without snapping to data points
    },
    timeScale: {
      timeVisible: true,
      secondsVisible: false,
    },
  });

  // Add candlestick series
  const candlestickSeries = chart.addSeries(CandlestickSeries, {
    upColor: '#26a69a',
    downColor: '#ef5350',
    borderVisible: false,
    wickUpColor: '#26a69a',
    wickDownColor: '#ef5350',
    lastValueVisible: false,
    priceLineVisible: false,
  });

  candlestickSeries.setData(candlestickData);

  // Add markers for fills
  const markers = fills.map(fill => ({
    time: fill.timestamp.toISOString().split('T')[0],
    position: fill.side === 'BUY' ? 'belowBar' as const : 'aboveBar' as const,
    color: fill.side === 'BUY' ? '#26a69a' : '#ef5350',
    shape: fill.side === 'BUY' ? 'arrowUp' as const : 'arrowDown' as const,
  }));

  createSeriesMarkers(candlestickSeries, markers);

  // Handle resize
  const handleResize = () => {
    chart.applyOptions({ width: container.clientWidth });
  };

  window.addEventListener('resize', handleResize);

  return chart;
}
