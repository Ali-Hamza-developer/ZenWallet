import { Transaction } from '../types';

export const exportToCSV = (transactions: Transaction[]) => {
  const headers = ['Date', 'Name', 'Type', 'Category', 'Amount'];
  const rows = transactions.map(t => [
    t.date,
    t.name,
    t.type,
    t.category,
    t.amount.toString()
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(e => e.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `zenwallet_export_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
