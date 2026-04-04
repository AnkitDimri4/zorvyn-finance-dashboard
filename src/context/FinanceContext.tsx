import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { Transaction } from "../types";
import { initialTransactions } from "../data/transactions";

type Role = "viewer" | "admin";
type Theme = "dark" | "light";

type TransactionFilters = {
  type: "all" | "income" | "expense";
  category: "all" | string;
  search: string;
  minAmount?: number;
  maxAmount?: number;
};

type SortBy = "date" | "amount";
type SortOrder = "asc" | "desc";

type FinanceContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  filters: TransactionFilters;
  setFilters: (
    updater: (prev: TransactionFilters) => TransactionFilters,
  ) => void;
  filteredTransactions: Transaction[];
  totals: {
    income: number;
    expenses: number;
    balance: number;
  };
  sortBy: SortBy;
  sortOrder: SortOrder;
  setSort: (sortBy: SortBy) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  loading: boolean;
};

const FinanceContext = createContext<FinanceContextValue | undefined>(
  undefined,
);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  // role & theme
  const [role, setRole] = useState<Role>("viewer");
  const [theme, setTheme] = useState<Theme>("dark");

  // transactions + loading (mock API)
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [filters, setFiltersState] = useState<TransactionFilters>({
    type: "all",
    category: "all",
    search: "",
    minAmount: undefined,
    maxAmount: undefined,
  });

  // sort state
  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const setFilters = (
    updater: (prev: TransactionFilters) => TransactionFilters,
  ) => {
    setFiltersState((prev) => updater(prev));
  };

  const setSort = (field: SortBy) => {
    setSortBy((prevField) => {
      if (prevField === field) {
        setSortOrder((prevOrder) => (prevOrder === "asc" ? "desc" : "asc"));
        return prevField;
      }
      setSortOrder("desc");
      return field;
    });
  };

  // Load once from mock JSON or fallback to initialTransactions
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/transactions.json");
        const data = (await res.json()) as Transaction[];

        const stored = window.localStorage.getItem("zorvyn_transactions");
        if (stored) {
          setTransactions(JSON.parse(stored));
        } else {
          setTransactions(data);
        }
      } catch {
        setTransactions(initialTransactions);
      } finally {
        setLoading(false);
      }
    };

    if (typeof window !== "undefined") {
      load();
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!transactions.length) return;
    window.localStorage.setItem(
      "zorvyn_transactions",
      JSON.stringify(transactions),
    );
  }, [transactions]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("zorvyn_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("zorvyn_role", role);
  }, [role]);

  // Derived data: filteredTransactions
  const filteredTransactions = useMemo(() => {
    const base = transactions.filter((tx) => {
      if (filters.type !== "all" && tx.type !== filters.type) return false;
      if (filters.category !== "all" && tx.category !== filters.category)
        return false;

      if (filters.search) {
        const term = filters.search.toLowerCase();
        const inDesc = tx.description?.toLowerCase().includes(term);
        const inCategory = tx.category.toLowerCase().includes(term);
        if (!inDesc && !inCategory) return false;
      }

      if (filters.minAmount != null && tx.amount < filters.minAmount)
        return false;

      if (filters.maxAmount != null && tx.amount > filters.maxAmount)
        return false;

      return true;
    });

    return base.sort((a, b) => {
      if (sortBy === "date") {
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sortOrder === "asc" ? da - db : db - da;
      } else {
        return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount;
      }
    });
  }, [transactions, filters, sortBy, sortOrder]);

  // Derived data: totals
  const totals = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = filteredTransactions
      .filter((t) => t.type === "expense")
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

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx)),
    );
  };

  const value: FinanceContextValue = {
    role,
    setRole,
    transactions,
    addTransaction,
    updateTransaction,
    filters,
    setFilters,
    filteredTransactions,
    totals,
    sortBy,
    sortOrder,
    setSort,
    theme,
    setTheme,
    loading,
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
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return ctx;
};