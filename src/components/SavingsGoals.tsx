import React, { useState } from 'react';
import { Target, TrendingUp, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SavingsGoal } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface SavingsGoalsProps {
  goals: SavingsGoal[];
  onAddGoal: (goal: SavingsGoal) => void;
  onUpdateGoal: (id: string, amount: number) => void;
  onDeleteGoal: (id: string) => void;
}

export const SavingsGoals: React.FC<SavingsGoalsProps> = ({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !target) return;
    onAddGoal({
      id: uuidv4(),
      name,
      targetAmount: parseFloat(target),
      currentAmount: 0,
      icon: 'Target'
    });
    setName('');
    setTarget('');
    setShowAdd(false);
  };

  return (
    <div className="card p-8 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted">Wealth Accumulation</h3>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="px-4 py-1.5 text-[10px] uppercase font-extrabold text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-full hover:bg-brand-accent/20 transition-all"
        >
          {showAdd ? 'Cancel' : '+ Goal'}
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 overflow-hidden border-b border-white/5 pb-8"
          >
            <input
              type="text"
              placeholder="Goal Designation"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field text-sm"
            />
            <input
              type="number"
              placeholder="Target Valuation ($)"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="input-field text-sm font-mono"
            />
            <button className="btn-primary py-3 text-[10px] uppercase tracking-widest">Inaugurate Goal</button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-10">
        {goals.map(goal => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">{goal.name}</h4>
                  <p className="text-[10px] text-brand-muted font-bold tracking-tight mt-1 uppercase">
                    ${goal.currentAmount.toLocaleString()} OF ${goal.targetAmount.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onUpdateGoal(goal.id, 100)}
                    className="p-2.5 bg-brand-success/10 text-brand-success hover:bg-brand-success/20 rounded-xl transition-all"
                    title="Add $100"
                  >
                    <Plus size={16} />
                  </button>
                  <button 
                    onClick={() => onDeleteGoal(goal.id)}
                    className="p-2.5 text-brand-muted hover:text-brand-danger bg-white/5 rounded-xl"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  className={`h-full rounded-full ${progress >= 100 ? 'bg-brand-success shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-brand-accent shadow-[0_0_10px_rgba(59,130,246,0.5)]'}`}
                />
              </div>
              {progress >= 100 && (
                <div className="bg-brand-success/10 border border-brand-success/20 rounded-lg py-2">
                  <p className="text-[9px] text-brand-success font-black uppercase tracking-[0.3em] text-center">Milestone Achieved</p>
                </div>
              )}
            </div>
          );
        })}
        {goals.length === 0 && (
          <div className="text-center py-10 border-2 border-dashed border-white/5 rounded-2xl">
            <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest">Commit to a new goal</p>
          </div>
        )}
      </div>
    </div>
  );
};
