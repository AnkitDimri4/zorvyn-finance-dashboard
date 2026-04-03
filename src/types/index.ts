export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'Salary'
  | 'Freelance'
  | 'Rent'
  | 'Food'
  | 'Shopping'
  | 'Investments'
  | 'Utilities'
  | 'Travel'
  | 'Entertainment';

export interface Transaction {
  id: string;
  date: string; 
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description?: string;
}