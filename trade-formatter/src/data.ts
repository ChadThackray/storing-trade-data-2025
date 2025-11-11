import type { Fill } from './types';
import type { CandlestickData } from 'lightweight-charts';

export type FillExample = {
  id: string;
  name: string;
  fills: Fill[];
};

// Example 1: 2 buys on different bars, then 1 sell - all at open prices
const basicExample: Fill[] = [
  {
    timestamp: new Date('2025-10-17T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'BUY',
    quantity: 0.5,
    price: 108194.27,
    commission: 5.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-19T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'BUY',
    quantity: 0.5,
    price: 107185.00,
    commission: 5.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-21T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: 1.0,
    price: 110532.09,
    commission: 10.00,
    meta: 'momentum'
  }
];

// Example 2: 1 buy followed by two 50/50 sells
const splitExitExample: Fill[] = [
  {
    timestamp: new Date('2025-10-17T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'BUY',
    quantity: 1.0,
    price: 108194.27,
    commission: 10.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-19T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: 0.5,
    price: 107185.00,
    commission: 5.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-21T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: 0.5,
    price: 110532.09,
    commission: 5.00,
    meta: 'momentum'
  }
];

// Example 3: Buy twice, then sell 25/75 split
const complexExample: Fill[] = [
  {
    timestamp: new Date('2025-10-16T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'BUY',
    quantity: 1.0,
    price: 110763.28,
    commission: 10.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-17T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'BUY',
    quantity: 1.0,
    price: 108194.27,
    commission: 10.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-20T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: 0.5,
    price: 108642.77,
    commission: 5.00,
    meta: 'momentum'
  },
  {
    timestamp: new Date('2025-10-21T09:00:00'),
    symbol: 'BTCUSDT',
    side: 'SELL',
    quantity: 1.5,
    price: 110532.09,
    commission: 15.00,
    meta: 'momentum'
  }
];

export const fillExamples: FillExample[] = [
  { id: 'basic', name: 'Split Entry', fills: basicExample },
  { id: 'split-exit', name: 'Split Exit', fills: splitExitExample },
  { id: 'complex', name: '2x Buy, 25/75 Exit', fills: complexExample }
];

// Default export for backward compatibility
export const fills: Fill[] = basicExample;

// Candlestick data from Binance (31 days of realistic BTC data)
export const candlestickData: CandlestickData[] = [
  { time: '2025-10-01' as any, open: 114048.94, high: 118649.10, low: 113966.67, close: 118594.99 },
  { time: '2025-10-02' as any, open: 118594.99, high: 121022.07, low: 118279.31, close: 120529.35 },
  { time: '2025-10-03' as any, open: 120529.35, high: 123894.99, low: 119248.30, close: 122232.00 },
  { time: '2025-10-04' as any, open: 122232.21, high: 122800.00, low: 121510.00, close: 122391.00 },
  { time: '2025-10-05' as any, open: 122390.99, high: 125708.42, low: 122136.00, close: 123482.31 },
  { time: '2025-10-06' as any, open: 123482.32, high: 126199.63, low: 123084.00, close: 124658.54 },
  { time: '2025-10-07' as any, open: 124658.54, high: 125126.00, low: 120574.94, close: 121332.95 },
  { time: '2025-10-08' as any, open: 121332.96, high: 124197.25, low: 121066.14, close: 123306.00 },
  { time: '2025-10-09' as any, open: 123306.01, high: 123762.94, low: 119651.47, close: 121662.40 },
  { time: '2025-10-10' as any, open: 121662.41, high: 122550.00, low: 102000.00, close: 112774.50 },
  { time: '2025-10-11' as any, open: 112774.49, high: 113322.39, low: 109561.59, close: 110644.40 },
  { time: '2025-10-12' as any, open: 110644.40, high: 115770.00, low: 109565.06, close: 114958.80 },
  { time: '2025-10-13' as any, open: 114958.81, high: 115963.81, low: 113616.50, close: 115166.00 },
  { time: '2025-10-14' as any, open: 115166.00, high: 115409.96, low: 109866.00, close: 113028.14 },
  { time: '2025-10-15' as any, open: 113028.13, high: 113612.35, low: 110164.00, close: 110763.28 },
  { time: '2025-10-16' as any, open: 110763.28, high: 111982.45, low: 107427.00, close: 108194.28 },
  { time: '2025-10-17' as any, open: 108194.27, high: 109240.00, low: 103528.23, close: 106431.68 },
  { time: '2025-10-18' as any, open: 106431.68, high: 107499.00, low: 106322.20, close: 107185.01 },
  { time: '2025-10-19' as any, open: 107185.00, high: 109450.07, low: 106103.36, close: 108642.78 },
  { time: '2025-10-20' as any, open: 108642.77, high: 111705.56, low: 107402.52, close: 110532.09 },
  { time: '2025-10-21' as any, open: 110532.09, high: 114000.00, low: 107473.72, close: 108297.67 },
  { time: '2025-10-22' as any, open: 108297.66, high: 109163.88, low: 106666.69, close: 107567.44 },
  { time: '2025-10-23' as any, open: 107567.45, high: 111293.61, low: 107500.00, close: 110078.18 },
  { time: '2025-10-24' as any, open: 110078.19, high: 112104.98, low: 109700.01, close: 111004.89 },
  { time: '2025-10-25' as any, open: 111004.90, high: 111943.19, low: 110672.86, close: 111646.27 },
  { time: '2025-10-26' as any, open: 111646.27, high: 115466.80, low: 111260.45, close: 114559.40 },
  { time: '2025-10-27' as any, open: 114559.41, high: 116400.00, low: 113830.01, close: 114107.65 },
  { time: '2025-10-28' as any, open: 114107.65, high: 116086.00, low: 112211.00, close: 112898.45 },
  { time: '2025-10-29' as any, open: 112898.44, high: 113643.73, low: 109200.00, close: 110021.29 },
  { time: '2025-10-30' as any, open: 110021.30, high: 111592.00, low: 106304.34, close: 108322.88 },
  { time: '2025-10-31' as any, open: 108322.87, high: 111190.00, low: 108275.28, close: 109608.01 }
];
