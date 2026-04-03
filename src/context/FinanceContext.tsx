import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { Transaction } from '../types';
import { initialTransactions } from '../data/transactions';

type Role = 'viewer' | 'admin';

type TransactionFilters = {
  type: 'all' | 'income' | 'expense';
  category: 'all' | string;
  search: string;
};

type SortBy = 'date' | 'amount';
type SortOrder = 'asc' | 'desc';

type FinanceContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  filters: TransactionFilters;
  setFilters: (updater: (prev: TransactionFilters) => TransactionFilters) => void;
  filteredTransactions: Transaction[];
  totals: {
    income: number;
    expenses: number;
    balance: number;
  };
  sortBy: SortBy;
  sortOrder: SortOrder;
  setSort: (sortBy: SortBy) => void;
};

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>('viewer');
  const [transactions, setTransactions] = useState<Transaction[]>(
    initialTransactions,
  );
  const [filters, setFiltersState] = useState<TransactionFilters>({
    type: 'all',
    category: 'all',
    search: '',
  });

  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const setFilters = (
    updater: (prev: TransactionFilters) => TransactionFilters,
  ) => {
    setFiltersState((prev) => updater(prev));
  };

  const setSort = (field: SortBy) => {
    setSortBy((prevField) => {
      if (prevField === field) {
        setSortOrder((prevOrder) => (prevOrder === 'asc' ? 'desc' : 'asc'));
        return prevField;
      }
      setSortOrder('desc');
      return field;
    });
  };

  const filteredTransactions = useMemo(() => {
    const base = transactions.filter((tx) => {
      if (filters.type !== 'all' && tx.type !== filters.type) return false;
      if (filters.category !== 'all' && tx.category !== filters.category)
        return false;
      if (filters.search) {
        const term = filters.search.toLowerCase();
        const inDesc = tx.description?.toLowerCase().includes(term);
        const inCategory = tx.category.toLowerCase().includes(term);
        return inDesc || inCategory;
      }
      return true;
    });

    return base.sort((a, b) => {
      if (sortBy === 'date') {
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sortOrder === 'asc' ? da - db : db - da;
      } else {
        return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
    });
  }, [transactions, filters, sortBy, sortOrder]);

  const totals = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [filteredTransactions]);

  const addTransaction = (tx: Transaction) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const value: FinanceContextValue = {
    role,
    setRole,
    transactions,
    addTransaction,
    filters,
    setFilters,
    filteredTransactions,
    totals,
    sortBy,
    sortOrder,
    setSort,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return ctx;
};