import React, { useState } from 'react';
import { Target, AlertCircle, Bell, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Category, Budget, BillNotification } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { format, isAfter, parseISO } from 'date-fns';

interface BudgetManagerProps {
  budgets: Budget[];
  transactions: any[];
  onSetBudget: (budget: Budget) => void;
}

export const BudgetManager: React.FC<BudgetManagerProps> = ({ budgets, transactions, onSetBudget }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Food');
  const [limit, setLimit] = useState('');

  const currentSpending = transactions
    .filter(t => t.type === 'expense' && t.category === selectedCategory)
    .reduce((sum, t) => sum + t.amount, 0);

  const budget = budgets.find(b => b.category === selectedCategory);
  const percentage = budget ? Math.min((currentSpending / budget.limit) * 100, 100) : 0;
  const isOver = budget && currentSpending > budget.limit;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!limit) return;
    onSetBudget({ category: selectedCategory, limit: parseFloat(limit) });
    setLimit('');
  };

  return (
    <div className="card p-8 h-full">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted mb-8">Asset Allocation</h3>
      
      <div className="flex flex-col gap-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category)}
              className="input-field w-full cursor-pointer"
            >
              {['Food', 'Transport', 'Shopping', 'Bills', 'Work', 'Entertainment', 'Health', 'Other'].map(cat => (
                <option key={cat} value={cat} className="bg-brand-card">{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Threshold</label>
            <input
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="Set new limit"
              className="input-field w-full font-mono"
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full py-3 text-xs tracking-widest uppercase"
          >
            Update Limit
          </button>
        </form>

        <div className="flex flex-col items-center justify-center text-center p-8 bg-[#121212] rounded-2xl border border-white/5">
          <div className="relative w-40 h-40 mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path 
                className="stroke-current text-white/5" 
                strokeWidth="2.5" 
                fill="none" 
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path 
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${percentage}, 100` }}
                className={`stroke-current ${isOver ? 'text-brand-danger' : 'text-brand-accent'}`}
                strokeWidth="2.5" 
                strokeLinecap="round" 
                fill="none" 
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-white">{percentage.toFixed(0)}%</span>
              <span className="text-[10px] text-brand-muted uppercase tracking-[0.2em] font-bold">Utilized</span>
            </div>
          </div>
          <p className="text-xs text-brand-muted leading-relaxed max-w-[220px] font-medium">
            {isOver 
              ? `Exceeded capacity by ${((currentSpending / budget!.limit - 1) * 100).toFixed(1)}%` 
              : `You have $${((budget?.limit || 0) - currentSpending).toLocaleString()} available for ${selectedCategory}.`}
          </p>
        </div>
      </div>
    </div>
  );
};

interface UpcomingBillsProps {
  bills: BillNotification[];
  onAddBill: (bill: BillNotification) => void;
  onToggleBill: (id: string) => void;
  onDeleteBill: (id: string) => void;
}

export const UpcomingBills: React.FC<UpcomingBillsProps> = ({ bills, onAddBill, onToggleBill, onDeleteBill }) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !date || !amount) return;
    onAddBill({
      id: uuidv4(),
      name,
      dueDate: date,
      amount: parseFloat(amount),
      isPaid: false
    });
    setName('');
    setDate('');
    setAmount('');
    setShowAdd(false);
  };

  const sortedBills = [...bills].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="card p-5 mt-auto flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Upcoming Bills</h4>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="text-[10px] uppercase font-bold text-brand-muted hover:text-white transition-colors"
        >
          {showAdd ? 'Close' : '+ Add'}
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSubmit}
            className="mb-4 space-y-2 overflow-hidden border-b border-brand-line pb-4"
          >
            <input
              type="text"
              placeholder="Entity name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-brand-accent outline-none"
            />
            <div className="flex gap-2">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-xs focus:ring-1 focus:ring-brand-accent outline-none"
              />
              <input
                type="number"
                placeholder="$0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-20 bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-xs focus:ring-1 focus:ring-brand-accent outline-none mono-stat"
              />
            </div>
            <button className="w-full py-1.5 bg-brand-accent/20 hover:bg-brand-accent/30 text-brand-accent rounded text-[10px] font-bold uppercase">Confirm</button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3 overflow-y-auto pr-1 flex-1 custom-scrollbar">
        {sortedBills.length === 0 && (
          <div className="text-center py-4 opacity-30">
            <p className="text-[10px] text-brand-muted uppercase">No pending alerts</p>
          </div>
        )}
        {sortedBills.map(bill => {
          const isOverdue = !bill.isPaid && isAfter(new Date(), parseISO(bill.dueDate));
          return (
            <motion.div 
              key={bill.id}
              layout
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${bill.isPaid ? 'bg-transparent border-transparent opacity-50' : 'bg-white/5 border-white/5'}`}
            >
              <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${bill.isPaid ? 'bg-white/5 text-brand-muted' : 'bg-brand-accent/10 text-brand-accent'}`}>
                <Bell size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${bill.isPaid ? 'line-through' : ''}`}>{bill.name}</p>
                <p className={`text-[10px] ${isOverdue ? 'text-brand-danger font-bold' : 'text-brand-muted'}`}>
                  {isOverdue ? 'Overdue • ' : ''}{format(parseISO(bill.dueDate), 'MMM dd')}
                </p>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <p className="text-xs font-bold mono-stat">${bill.amount.toFixed(0)}</p>
                <div className="flex gap-2">
                  {!bill.isPaid && (
                    <button onClick={() => onToggleBill(bill.id)} className="text-[9px] uppercase font-bold text-brand-accent hover:underline">Pay</button>
                  )}
                  <button onClick={() => onDeleteBill(bill.id)} className="text-[9px] uppercase font-bold text-brand-danger/50 hover:text-brand-danger">Clear</button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
