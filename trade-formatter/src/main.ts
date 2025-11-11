import './style.css'
import type { ViewMode } from './types'
import { fills } from './data'
import { calculateRoundTripTrades, calculatePerExitTrades, calculatePerEntryTrades } from './transforms'
import { initializeChart } from './chart'

let currentView: ViewMode = 'roundtrip';

function formatTime(date: Date): string {
  return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
}

function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}

function renderRawFills() {
  const tbody = document.querySelector('#fills-table tbody');
  if (!tbody) return;

  tbody.innerHTML = fills.map(fill => `
    <tr class="${fill.side.toLowerCase()}">
      <td>${formatTime(fill.timestamp)}</td>
      <td>${fill.symbol}</td>
      <td>${fill.side}</td>
      <td>${fill.quantity}</td>
      <td>${formatCurrency(fill.price)}</td>
      <td>${formatCurrency(fill.commission || 0)}</td>
      <td>${fill.meta}</td>
    </tr>
  `).join('');
}

function renderFormattedTable() {
  const titleEl = document.querySelector('#formatted-title');
  const tableEl = document.querySelector('#formatted-table');
  if (!titleEl || !tableEl) return;

  const thead = tableEl.querySelector('thead');
  const tbody = tableEl.querySelector('tbody');
  if (!thead || !tbody) return;

  if (currentView === 'raw') {
    titleEl.textContent = 'Raw Fills (Duplicate)';
    thead.innerHTML = `
      <tr>
        <th>Date</th>
        <th>Symbol</th>
        <th>Side</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Commission</th>
        <th>Meta</th>
      </tr>
    `;
    tbody.innerHTML = fills.map(fill => `
      <tr class="${fill.side.toLowerCase()}">
        <td>${formatTime(fill.timestamp)}</td>
        <td>${fill.symbol}</td>
        <td>${fill.side}</td>
        <td>${fill.quantity}</td>
        <td>${formatCurrency(fill.price)}</td>
        <td>${formatCurrency(fill.commission || 0)}</td>
        <td>${fill.meta}</td>
      </tr>
    `).join('');
  } else if (currentView === 'roundtrip') {
    titleEl.textContent = 'Round-trip Trade';
    const trades = calculateRoundTripTrades(fills);
    thead.innerHTML = `
      <tr>
        <th>Symbol</th>
        <th>Entry Price</th>
        <th>Exit Price</th>
        <th>Qty</th>
        <th>P&L</th>
        <th>Fills</th>
        <th>Meta</th>
      </tr>
    `;
    tbody.innerHTML = trades.map(trade => `
      <tr class="${trade.pnl >= 0 ? 'profit' : 'loss'}">
        <td>${trade.symbol}</td>
        <td>${formatCurrency(trade.entryPrice)}</td>
        <td>${formatCurrency(trade.exitPrice)}</td>
        <td>${trade.quantity}</td>
        <td>${formatCurrency(trade.pnl)}</td>
        <td>${trade.entryFills} entry / ${trade.exitFills} exit</td>
        <td>${trade.meta}</td>
      </tr>
    `).join('');
  } else if (currentView === 'perexit') {
    titleEl.textContent = 'Per-Exit Trades';
    const trades = calculatePerExitTrades(fills);
    thead.innerHTML = `
      <tr>
        <th>Date</th>
        <th>Symbol</th>
        <th>Avg Entry Price</th>
        <th>Exit Price</th>
        <th>Qty</th>
        <th>P&L</th>
        <th>Meta</th>
      </tr>
    `;
    tbody.innerHTML = trades.map(trade => `
      <tr class="${trade.pnl >= 0 ? 'profit' : 'loss'}">
        <td>${formatTime(trade.exitTimestamp)}</td>
        <td>${trade.symbol}</td>
        <td>${formatCurrency(trade.entryPrice)}</td>
        <td>${formatCurrency(trade.exitPrice)}</td>
        <td>${trade.quantity}</td>
        <td>${formatCurrency(trade.pnl)}</td>
        <td>${trade.meta}</td>
      </tr>
    `).join('');
  } else if (currentView === 'perentry') {
    titleEl.textContent = 'Per-Entry Trades';
    const trades = calculatePerEntryTrades(fills);
    thead.innerHTML = `
      <tr>
        <th>Date</th>
        <th>Symbol</th>
        <th>Entry Price</th>
        <th>Avg Exit Price</th>
        <th>Qty</th>
        <th>P&L</th>
        <th>Meta</th>
      </tr>
    `;
    tbody.innerHTML = trades.map(trade => `
      <tr class="${trade.pnl >= 0 ? 'profit' : 'loss'}">
        <td>${formatTime(trade.entryTimestamp)}</td>
        <td>${trade.symbol}</td>
        <td>${formatCurrency(trade.entryPrice)}</td>
        <td>${formatCurrency(trade.exitPrice)}</td>
        <td>${trade.quantity}</td>
        <td>${formatCurrency(trade.pnl)}</td>
        <td>${trade.meta}</td>
      </tr>
    `).join('');
  }
}

function updateView(mode: ViewMode) {
  currentView = mode;

  // Update button states
  document.querySelectorAll('.hotkey-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`#btn-${mode}`)?.classList.add('active');

  // Render tables
  renderFormattedTable();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const chartContainer = document.querySelector('#chart') as HTMLElement;
  if (chartContainer) {
    initializeChart(chartContainer, fills);
  }

  renderRawFills();
  renderFormattedTable();

  // Set up button handlers
  document.querySelector('#btn-raw')?.addEventListener('click', () => updateView('raw'));
  document.querySelector('#btn-roundtrip')?.addEventListener('click', () => updateView('roundtrip'));
  document.querySelector('#btn-perexit')?.addEventListener('click', () => updateView('perexit'));
  document.querySelector('#btn-perentry')?.addEventListener('click', () => updateView('perentry'));

  // Set up keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === '1') updateView('raw');
    if (e.key === '2') updateView('roundtrip');
    if (e.key === '3') updateView('perexit');
    if (e.key === '4') updateView('perentry');
  });
});
