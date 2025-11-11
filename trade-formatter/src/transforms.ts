import type { Fill, RoundTripTrade, PerExitTrade, PerEntryTrade } from './types';

export function calculateRoundTripTrades(fills: Fill[]): RoundTripTrade[] {
  // Group fills by meta
  const fillsByMeta = fills.reduce((acc, fill) => {
    if (!acc[fill.meta]) {
      acc[fill.meta] = [];
    }
    acc[fill.meta].push(fill);
    return acc;
  }, {} as Record<string, Fill[]>);

  // Calculate round trip trade for each meta group
  const trades: RoundTripTrade[] = [];

  for (const [meta, metaFills] of Object.entries(fillsByMeta)) {
    const buys = metaFills.filter(f => f.side === 'BUY');
    const sells = metaFills.filter(f => f.side === 'SELL');

    if (buys.length === 0 || sells.length === 0) {
      continue;
    }

    // Calculate average entry price
    const totalBuyQuantity = buys.reduce((sum, f) => sum + f.quantity, 0);
    const totalBuyCost = buys.reduce((sum, f) => sum + (f.quantity * f.price), 0);
    const avgEntryPrice = totalBuyCost / totalBuyQuantity;

    // Calculate average exit price
    const totalSellQuantity = sells.reduce((sum, f) => sum + f.quantity, 0);
    const totalSellRevenue = sells.reduce((sum, f) => sum + (f.quantity * f.price), 0);
    const avgExitPrice = totalSellRevenue / totalSellQuantity;

    // Calculate P&L
    const quantity = Math.min(totalBuyQuantity, totalSellQuantity);
    const totalCommissions = metaFills.reduce((sum, f) => sum + (f.commission || 0), 0);
    const pnl = (avgExitPrice - avgEntryPrice) * quantity - totalCommissions;

    trades.push({
      symbol: metaFills[0].symbol,
      entryPrice: avgEntryPrice,
      exitPrice: avgExitPrice,
      quantity,
      pnl,
      entryFills: buys.length,
      exitFills: sells.length,
      entryTimestamp: buys[0].timestamp,
      exitTimestamp: sells[sells.length - 1].timestamp,
      meta
    });
  }

  return trades;
}

export function calculatePerExitTrades(fills: Fill[]): PerExitTrade[] {
  // Group fills by meta
  const fillsByMeta = fills.reduce((acc, fill) => {
    if (!acc[fill.meta]) {
      acc[fill.meta] = [];
    }
    acc[fill.meta].push(fill);
    return acc;
  }, {} as Record<string, Fill[]>);

  // Calculate per-exit trades for each meta group
  const trades: PerExitTrade[] = [];

  for (const [meta, metaFills] of Object.entries(fillsByMeta)) {
    const buys = metaFills.filter(f => f.side === 'BUY');
    const sells = metaFills.filter(f => f.side === 'SELL');

    if (buys.length === 0 || sells.length === 0) {
      continue;
    }

    // Calculate average entry price from all buys with this meta
    const totalBuyQuantity = buys.reduce((sum, f) => sum + f.quantity, 0);
    const totalBuyCost = buys.reduce((sum, f) => sum + (f.quantity * f.price), 0);
    const avgEntryPrice = totalBuyCost / totalBuyQuantity;

    // Create one trade per exit with this meta
    for (const sell of sells) {
      const totalCommissions = (buys.reduce((sum, f) => sum + (f.commission || 0), 0) / sells.length) + (sell.commission || 0);
      const pnl = (sell.price - avgEntryPrice) * sell.quantity - totalCommissions;

      trades.push({
        symbol: sell.symbol,
        entryPrice: avgEntryPrice,
        exitPrice: sell.price,
        quantity: sell.quantity,
        pnl,
        exitTimestamp: sell.timestamp,
        meta
      });
    }
  }

  return trades;
}

export function calculatePerEntryTrades(fills: Fill[]): PerEntryTrade[] {
  // Group fills by meta
  const fillsByMeta = fills.reduce((acc, fill) => {
    if (!acc[fill.meta]) {
      acc[fill.meta] = [];
    }
    acc[fill.meta].push(fill);
    return acc;
  }, {} as Record<string, Fill[]>);

  // Calculate per-entry trades for each meta group
  const trades: PerEntryTrade[] = [];

  for (const [meta, metaFills] of Object.entries(fillsByMeta)) {
    const buys = metaFills.filter(f => f.side === 'BUY');
    const sells = metaFills.filter(f => f.side === 'SELL');

    if (buys.length === 0 || sells.length === 0) {
      continue;
    }

    // Calculate average exit price from all sells with this meta
    const totalSellQuantity = sells.reduce((sum, f) => sum + f.quantity, 0);
    const totalSellRevenue = sells.reduce((sum, f) => sum + (f.quantity * f.price), 0);
    const avgExitPrice = totalSellRevenue / totalSellQuantity;

    // Create one trade per entry with this meta
    for (const buy of buys) {
      const totalCommissions = (sells.reduce((sum, f) => sum + (f.commission || 0), 0) / buys.length) + (buy.commission || 0);
      const pnl = (avgExitPrice - buy.price) * buy.quantity - totalCommissions;

      trades.push({
        symbol: buy.symbol,
        entryPrice: buy.price,
        exitPrice: avgExitPrice,
        quantity: buy.quantity,
        pnl,
        entryTimestamp: buy.timestamp,
        meta
      });
    }
  }

  return trades;
}
