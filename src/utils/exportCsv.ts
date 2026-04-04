import { Transaction } from '../types';

export const exportTransactionsToCsv = (transactions: Transaction[]) => {
  if (!transactions.length) return;

  const header = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) => [
    t.date,
    t.description ?? '',
    t.category,
    t.type,
    t.amount.toString(),
  ]);

  const csvContent = [header, ...rows]
    .map((row) =>
      row.map((v) => `"${v.replace(/"/g, '""')}"`).join(','),
    )
    .join('\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'zorvyn-transactions.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};