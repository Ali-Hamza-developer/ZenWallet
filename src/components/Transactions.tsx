import React, { useState } from 'react';
import { PlusCircle, Search, Filter, Trash2, Download, Utensils, Car, ShoppingBag, FileText, Briefcase, Tv, Heart, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import { Transaction, Category, TransactionType } from '../types';
import { format } from 'date-fns';

const categoryIcons: Record<string, any> = {
  Food: Utensils,
  Transport: Car,
  Shopping: ShoppingBag,
  Bills: FileText,
  Work: Briefcase,
  Entertainment: Tv,
  Health: Heart,
  Other: Zap,
};

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Other');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<TransactionType>('expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount) return;

    onAdd({
      id: uuidv4(),
      name,
      amount: parseFloat(amount),
      category,
      date,
      type
    });

    setName('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Description</label>
          <input
            id="transaction-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Monthly Grocery"
            className="input-field"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Amount</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="$ 0.00"
            className="input-field font-mono text-lg"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="input-field cursor-pointer"
          >
            <option value="Food">Food & Dining</option>
            <option value="Transport">Transportation</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills & Utilities</option>
            <option value="Work">Professional</option>
            <option value="Entertainment">Leisure</option>
            <option value="Health">Wellness</option>
            <option value="Other">Miscellaneous</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Effective Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Ledger Type</label>
          <div className="flex bg-[#121212] border border-brand-line rounded-xl p-1.5 h-[48px]">
            <button
              id="expense-btn"
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${type === 'expense' ? 'bg-brand-danger text-white shadow-lg' : 'text-brand-muted hover:text-white'}`}
            >
              Expense
            </button>
            <button
              id="income-btn"
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${type === 'income' ? 'bg-brand-success text-brand-bg shadow-lg' : 'text-brand-muted hover:text-white'}`}
            >
              Income
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="btn-primary w-full py-4 text-sm tracking-widest uppercase hover:scale-[1.01] active:scale-[0.99]"
      >
        Register Transaction
      </button>
    </form>
  );
};

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onExport: () => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete, onExport }) => {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [search, setSearch] = useState('');

  const filteredTransactions = transactions
    .filter(t => filter === 'All' || t.category === filter)
    .filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="card flex flex-col min-h-0 h-full overflow-hidden">
      <div className="p-8 border-b border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold text-white">History</h3>
          <span className="text-[10px] bg-brand-accent/10 border border-brand-accent/20 px-3 py-1 rounded-full text-brand-accent font-bold tracking-widest">
            {filteredTransactions.length} ENTRIES
          </span>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 lg:flex-none">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              placeholder="Filter ledger..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[#121212] border border-brand-line rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-1 focus:ring-brand-accent outline-none w-full lg:w-48 transition-all"
            />
          </div>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Category | 'All')}
            className="bg-[#121212] border border-brand-line rounded-xl px-4 py-2.5 text-sm text-brand-text outline-none cursor-pointer hover:border-brand-accent transition-colors"
          >
            <option value="All">All Categories</option>
            {['Food', 'Transport', 'Shopping', 'Bills', 'Work', 'Entertainment', 'Health', 'Other'].map(cat => (
              <option key={cat} value={cat} className="bg-brand-card">{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 pt-0 custom-scrollbar">
        <table className="w-full text-left text-sm border-separate border-spacing-y-3">
          <thead className="sticky top-0 bg-brand-card text-brand-muted uppercase text-[10px] tracking-widest z-10">
            <tr className="h-12">
              <th className="font-bold px-4">Entity & Category</th>
              <th className="font-bold">Transaction Date</th>
              <th className="font-bold text-right px-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filteredTransactions.map(transaction => (
                <motion.tr
                  key={transaction.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="group hover:bg-white/5 transition-colors relative"
                >
                  <td className="py-4 px-4 rounded-l-2xl border-t border-b border-l border-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl shrink-0 ${
                        transaction.type === 'income' ? 'bg-brand-success/10 text-brand-success' : 'bg-brand-line/50 text-brand-muted'
                      }`}>
                        {React.createElement(categoryIcons[transaction.category] || Zap, { size: 18 })}
                      </div>
                      <div>
                        <p className="font-bold text-white group-hover:text-brand-accent transition-colors">{transaction.name}</p>
                        <p className="text-[10px] text-brand-muted uppercase tracking-widest font-semibold mt-0.5">{transaction.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-brand-muted font-medium border-t border-b border-white/5">
                    {format(new Date(transaction.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="py-4 px-4 text-right rounded-r-2xl border-t border-b border-r border-white/5 font-bold relative">
                    <div className="flex items-center justify-end gap-4">
                      <span className={transaction.type === 'income' ? 'text-brand-success' : 'text-white'}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                      <button
                        onClick={() => onDelete(transaction.id)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-brand-muted hover:text-brand-danger transition-all bg-white/5 rounded-lg ml-2"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 opacity-30">
            <p className="text-brand-muted text-xs font-medium uppercase tracking-widest">No ledger entries found</p>
          </div>
        )}
      </div>
    </div>
  );
};
