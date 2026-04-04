import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export const ThemeToggle = () => {
  const { theme, setTheme } = useFinance();
  const isDark = theme === 'dark';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const buttonClass = isDark
    ? 'flex items-center gap-2 rounded-full border border-slate-600 bg-slate-900 px-2 py-1 text-xs text-slate-100 shadow-sm'
    : 'flex items-center gap-2 rounded-full border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm';

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle theme"
      className={buttonClass}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <span className="relative h-5 w-5">
        <Sun
          className={`absolute inset-0 h-5 w-5 text-amber-500 transition-all duration-200 ${
            isDark ? 'scale-0 opacity-0 rotate-90' : 'scale-100 opacity-100 rotate-0'
          }`}
        />
        <Moon
          className={`absolute inset-0 h-5 w-5 text-slate-200 transition-all duration-200 ${
            isDark ? 'scale-100 opacity-100 rotate-0' : 'scale-0 opacity-0 -rotate-90'
          }`}
        />
      </span>
      <span className="min-w-[40px] text-[11px] font-medium">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
};