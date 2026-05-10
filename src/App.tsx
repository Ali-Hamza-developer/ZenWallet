/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Stats } from './components/Stats';
import { TransactionForm, TransactionList } from './components/Transactions';
import { Analytics } from './components/Analytics';
import { BudgetManager, UpcomingBills } from './components/Budget';
import { SavingsGoals } from './components/SavingsGoals';
import { CurrencyConverter } from './components/CurrencyConverter';
import { ActivityGame } from './components/ActivityGame';
import { Transaction, Budget, BillNotification, SavingsGoal } from './types';
import { exportToCSV } from './utils/csvExport';
import { Moon, Sun, LayoutDashboard, History, PieChart, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('budgets');
    return saved ? JSON.parse(saved) : [];
  });

  const [bills, setBills] = useState<BillNotification[]>(() => {
    const saved = localStorage.getItem('bills');
    return saved ? JSON.parse(saved) : [];
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('savingsGoals');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'analytics' | 'bills'>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('bills', JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    localStorage.setItem('savingsGoals', JSON.stringify(savingsGoals));
  }, [savingsGoals]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome,
      totalExpenses,
      totalBalance: totalIncome - totalExpenses
    };
  }, [transactions]);

  const addTransaction = (t: Transaction) => setTransactions([...transactions, t]);
  const deleteTransaction = (id: string) => setTransactions(transactions.filter(t => t.id !== id));
  
  const setBudget = (b: Budget) => {
    const existing = budgets.findIndex(item => item.category === b.category);
    if (existing > -1) {
      const newBudgets = [...budgets];
      newBudgets[existing] = b;
      setBudgets(newBudgets);
    } else {
      setBudgets([...budgets, b]);
    }
  };

  const addBill = (b: BillNotification) => setBills([...bills, b]);
  const toggleBill = (id: string) => setBills(bills.map(b => b.id === id ? { ...b, isPaid: !b.isPaid } : b));
  const deleteBill = (id: string) => setBills(bills.filter(b => b.id !== id));

  const addSavingsGoal = (g: SavingsGoal) => setSavingsGoals([...savingsGoals, g]);
  const updateSavingsGoal = (id: string, amount: number) => {
    setSavingsGoals(savingsGoals.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g));
  };
  const deleteSavingsGoal = (id: string) => setSavingsGoals(savingsGoals.filter(g => g.id !== id));

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-brand-bg text-brand-text' : 'bg-slate-50 text-slate-900'}`}>
      <header className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-brand-accent uppercase">Financial Summary</span>
          <h1 className="text-3xl font-bold">Personal Ledger</h1>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => exportToCSV(transactions)}
            className="hidden md:block px-4 py-2 text-[10px] font-bold uppercase tracking-widest card glass hover:bg-white/5 transition-all"
          >
            Export CSV
          </button>
          <button 
            id="theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-full card hover:bg-white/5 text-brand-muted hover:text-white transition-all shadow-sm"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mb-4">
        <nav className="flex items-center gap-8 border-b border-brand-line">
          {[
            { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
            { id: 'history', label: 'Ledger', icon: History },
            { id: 'analytics', label: 'Insights', icon: PieChart },
            { id: 'bills', label: 'Upcoming', icon: Bell },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative pb-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all ${
                activeTab === tab.id 
                ? 'text-brand-accent' 
                : 'text-brand-muted hover:text-white'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent shadow-[0_0_10px_rgba(59,130,246,0.8)]" 
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <Stats 
          totalBalance={stats.totalBalance}
          totalIncome={stats.totalIncome}
          totalExpenses={stats.totalExpenses}
        />

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-16"
            >
              <section>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">Add Transaction</h2>
                  <p className="text-brand-muted text-sm mt-1">Keep track of your daily movements.</p>
                </div>
                <TransactionForm onAdd={addTransaction} />
              </section>
              
              <section>
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Analytics</h2>
                    <p className="text-brand-muted text-sm mt-1">Visualize your spending patterns.</p>
                  </div>
                </div>
                <Analytics transactions={transactions} />
              </section>

              <section>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">Budget & Goals</h2>
                  <p className="text-brand-muted text-sm mt-1">Set limits and save for the future.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <BudgetManager budgets={budgets} transactions={transactions} onSetBudget={setBudget} />
                  <SavingsGoals 
                    goals={savingsGoals} 
                    onAddGoal={addSavingsGoal} 
                    onUpdateGoal={updateSavingsGoal} 
                    onDeleteGoal={deleteSavingsGoal} 
                  />
                </div>
              </section>

              <section>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">Recent Ledger</h2>
                  <p className="text-brand-muted text-sm mt-1">Detailed view of your last transactions.</p>
                </div>
                <TransactionList 
                  transactions={transactions.slice(0, 8)} 
                  onDelete={deleteTransaction} 
                  onExport={() => exportToCSV(transactions)} 
                />
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <ActivityGame />
                <div className="flex flex-col gap-8">
                  <CurrencyConverter />
                  <div className="card p-8 flex flex-col gap-6 bg-gradient-to-br from-brand-card to-[#222]">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-accent flex items-center gap-3">
                      <span className="w-1 h-4 bg-brand-accent rounded-full" />
                      Islamic Guidance
                    </h3>
                    <div className="space-y-6">
                      <p className="text-2xl font-bold leading-relaxed text-center text-white" dir="rtl">
                        وَكُلُوا۟ وَٱشْرَبُوا۟ وَلَا تُسْرِفُوٓا۟ ۚ إِنَّهُۥ لَا يُحِبُّ ٱلْمُسْرِفِينَ
                      </p>
                      <div className="space-y-3 pt-4 border-t border-white/10">
                        <p className="text-sm text-brand-text font-medium leading-relaxed">
                          "Eat and drink but waste not by extravagance. Certainly He (Allah) likes not the extravagant."
                        </p>
                        <p className="text-xs text-brand-muted leading-relaxed" dir="rtl">
                          "اور کھاؤ اور پیو اور حد سے نہ گزرو، بے شک وہ حد سے گزرنے والوں کو پسند نہیں کرتا۔"
                        </p>
                        <span className="text-[10px] text-brand-muted block mt-2 uppercase font-bold tracking-widest">— Surah Al-A'raf 7:31</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <TransactionList 
                transactions={transactions} 
                onDelete={deleteTransaction} 
                onExport={() => exportToCSV(transactions)} 
              />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Analytics transactions={transactions} />
            </motion.div>
          )}

          {activeTab === 'bills' && (
            <motion.div
              key="bills"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-2">
                <UpcomingBills 
                  bills={bills} 
                  onAddBill={addBill} 
                  onToggleBill={toggleBill} 
                  onDeleteBill={deleteBill} 
                />
              </div>
              <div className="lg:col-span-1 glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Active Bills</span>
                    <span className="font-bold">{bills.filter(b => !b.isPaid).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Total Upcoming</span>
                    <span className="font-bold mono-stat text-brand-accent">
                      ${bills.filter(b => !b.isPaid).reduce((sum, b) => sum + b.amount, 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-4 border-t border-brand-line">
                    <p className="text-xs text-brand-muted italic">
                      "A small leak will sink a great ship." — Benjamin Franklin
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <footer className="py-12 border-t border-brand-line/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-brand-muted text-sm">ZenWallet • Your Private Expense Tracker</p>
          <p className="text-[10px] text-brand-muted/50 mt-1 uppercase tracking-widest">Built with precision for the modern saver</p>
        </div>
      </footer>
    </div>
  );
}
