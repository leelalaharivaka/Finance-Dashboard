import { createContext, useContext, useState, useMemo } from 'react';
import { initialTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
    const [transactions, setTransactions] = useState(initialTransactions);
    const [role, setRole] = useState('viewer'); // 'viewer' or 'admin'
    const [theme, setTheme] = useState('light'); // 'light' or 'dark'

    // Global filters that might apply across the dashboard
    const [dateRange, setDateRange] = useState('All time');

    const addTransaction = (transaction) => {
        if (role !== 'admin') return;
        setTransactions(prev => [{ ...transaction, id: Date.now().toString() }, ...prev]);
    };

    const deleteTransaction = (id) => {
        if (role !== 'admin') return;
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const updateTransaction = (id, updatedTransaction) => {
        if (role !== 'admin') return;
        setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedTransaction } : t));
    };

    const toggleRole = () => {
        setRole(prev => prev === 'admin' ? 'viewer' : 'admin');
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const value = {
        transactions,
        role,
        theme,
        dateRange,
        setDateRange,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        toggleRole,
        toggleTheme
    };

    return (
        <FinanceContext.Provider value={value}>
            {children}
        </FinanceContext.Provider>
    );
};
