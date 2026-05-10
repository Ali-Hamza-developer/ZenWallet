import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsProps {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

export const Stats: React.FC<StatsProps> = ({ totalBalance, totalIncome, totalExpenses }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-8 flex flex-col justify-center min-h-[160px] relative group border-l-4 border-l-brand-accent"
      >
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
          <Wallet size={64} className="text-brand-accent" />
        </div>
        <p className="text-brand-muted text-xs uppercase tracking-[0.2em] mb-2 font-bold">Total Balance</p>
        <h2 className="text-5xl font-extrabold tracking-tight text-white">
          ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h2>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-8 flex flex-col justify-center min-h-[160px] border-l-4 border-l-brand-success"
      >
        <div className="flex items-center gap-2 mb-2">
          <p className="text-brand-muted text-xs uppercase tracking-[0.2em] font-bold">Monthly Income</p>
        </div>
        <h2 className="text-4xl font-extrabold text-brand-success">
          +${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h2>
        <div className="mt-2 w-full h-1 bg-brand-success/10 rounded-full overflow-hidden">
          <div className="w-full h-full bg-brand-success opacity-20" />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-8 flex flex-col justify-center min-h-[160px] border-l-4 border-l-brand-danger"
      >
        <div className="flex items-center gap-2 mb-2">
          <p className="text-brand-muted text-xs uppercase tracking-[0.2em] font-bold">Monthly Expenses</p>
        </div>
        <h2 className="text-4xl font-extrabold text-brand-danger">
          -${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h2>
        <div className="mt-2 w-full h-1 bg-brand-danger/10 rounded-full overflow-hidden">
          <div className="w-full h-full bg-brand-danger opacity-20" />
        </div>
      </motion.div>
    </div>
  );
};
