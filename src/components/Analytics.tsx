import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Transaction, Category } from '../types';
import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { motion } from 'motion/react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface AnalyticsProps {
  transactions: Transaction[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ transactions }) => {
  // Monthly spending chart data
  const last6Months = Array.from({ length: 6 }).map((_, i) => subMonths(new Date(), i)).reverse();
  const monthlyData = last6Months.map(month => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const total = transactions
      .filter(t => t.type === 'expense')
      .filter(t => {
        const date = new Date(t.date);
        return isWithinInterval(date, { start, end });
      })
      .reduce((sum, t) => sum + t.amount, 0);
    return total;
  });

  const barChartData = {
    labels: last6Months.map(m => format(m, 'MMM')),
    datasets: [
      {
        label: 'Monthly Spending',
        data: monthlyData,
        backgroundColor: '#39FF14',
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#0F0F11',
        titleFont: { family: 'Inter', weight: 'bold' as const },
        bodyFont: { family: 'Inter' },
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.03)', drawTicks: false },
        ticks: { color: '#6B7280', font: { size: 10 } }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#6B7280', font: { size: 10 } }
      }
    }
  };

  // Category summary data
  const categories: Category[] = ['Food', 'Transport', 'Shopping', 'Bills', 'Work', 'Entertainment', 'Health', 'Other'];
  const categoryTotals = categories.map(cat => ({
    category: cat,
    total: transactions
      .filter(t => t.type === 'expense' && t.category === cat)
      .reduce((sum, t) => sum + t.amount, 0)
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  const doughnutData = {
    labels: categoryTotals.map(c => c.category),
    datasets: [{
      data: categoryTotals.map(c => c.total),
      backgroundColor: [
        '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899', '#6366F1', '#9CA3AF'
      ],
      borderWidth: 0,
    }]
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="card p-8 h-[450px]">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h3 className="text-xl font-bold text-white">Monthly Trajectory</h3>
            <p className="text-[10px] text-brand-muted uppercase tracking-[0.2em] mt-2 font-bold">Six Month Expense Evaluation</p>
          </div>
          <div className="flex gap-4">
            <span className="flex items-center gap-2 text-[10px] text-brand-muted uppercase tracking-widest font-bold">
              <div className="w-3 h-1 rounded-full bg-brand-accent shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div> Volume
            </span>
          </div>
        </div>
        <div className="h-[280px]">
          <Bar data={barChartData} options={chartOptions} />
        </div>
      </div>

      <div className="card p-8">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted mb-10">Distribution by Category</h3>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-64 h-64 relative group shrink-0">
            <Doughnut 
              data={doughnutData} 
              options={{ 
                plugins: { legend: { display: false } },
                cutout: '80%'
              }} 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-brand-muted uppercase tracking-[0.3em] font-bold">Aggregate</span>
              <span className="text-4xl font-extrabold mt-1">
                ${categoryTotals.reduce((s, c) => s + c.total, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>
          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {categoryTotals.slice(0, 6).map((c, i) => (
              <div key={c.category} className="space-y-3">
                <div className="flex justify-between text-xs tracking-widest uppercase items-baseline">
                  <span className="text-brand-muted font-bold">{c.category}</span>
                  <span className="font-extrabold text-white text-base">${c.total.toLocaleString()}</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(c.total / Math.max(...categoryTotals.map(v => v.total))) * 100}%` }}
                    style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i % 8] }}
                    className="h-full opacity-90 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
