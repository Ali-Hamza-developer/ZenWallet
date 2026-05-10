import React, { useState } from 'react';
import { RefreshCw, DollarSign } from 'lucide-react';

export const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState<number>(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('PKR');

  // Hardcoded approximate rates for demonstration
  const rates: Record<string, number> = {
    'USD': 1,
    'PKR': 278,
    'SAR': 3.75,
    'AED': 3.67,
    'GBP': 0.79,
    'EUR': 0.92
  };

  const convert = () => {
    const inUSD = amount / rates[from];
    return (inUSD * rates[to]).toFixed(2);
  };

  return (
    <div className="card p-8 flex flex-col gap-6">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted">Global Liquidity</h3>
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase text-brand-muted font-bold tracking-widest">Base Value</label>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="input-field w-full font-mono text-base"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase text-brand-muted font-bold tracking-widest">Source</label>
            <select 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="input-field w-full cursor-pointer text-xs"
            >
              {Object.keys(rates).map(c => <option key={c} value={c} className="bg-brand-card">{c}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase text-brand-muted font-bold tracking-widest">Target</label>
            <select 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="input-field w-full cursor-pointer text-xs"
            >
              {Object.keys(rates).map(c => <option key={c} value={c} className="bg-brand-card">{c}</option>)}
            </select>
          </div>
        </div>
        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-col pr-4">
            <span className="text-[10px] text-brand-muted uppercase font-bold tracking-[0.2em] mb-1">Exchange Projection</span>
            <span className="text-2xl font-black text-brand-accent tracking-tighter">
              {Number(convert()).toLocaleString()} <span className="text-xs opacity-50 ml-1">{to}</span>
            </span>
          </div>
          <button className="p-4 bg-brand-accent/10 text-brand-accent rounded-2xl hover:bg-brand-accent/20 transition-all border border-brand-accent/20">
            <RefreshCw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
