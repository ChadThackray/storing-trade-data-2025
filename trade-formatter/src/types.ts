export type Fill = {
  timestamp: Date;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  commission?: number;
  meta: string;
}

export type RoundTripTrade = {
  symbol: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  pnl: number;
  entryFills: number;
  exitFills: number;
  entryTimestamp: Date;
  exitTimestamp: Date;
  meta: string;
}

export type PerExitTrade = {
  symbol: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  pnl: number;
  exitTimestamp: Date;
  meta: string;
}

export type ViewMode = 'raw' | 'roundtrip' | 'perexit' | 'perentry';

export type PerEntryTrade = {
  symbol: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  pnl: number;
  entryTimestamp: Date;
  meta: string;
}
