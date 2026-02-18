
import React, { createContext, useState, useEffect, useContext } from 'react';
import { Database } from '../database/Database';
import { Expense } from '../models/types';

interface AppContextType {
    expenses: Expense[];
    loading: boolean;
    addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
    deleteExpense: (id: number) => Promise<void>;
    updateExpense: (expense: Expense) => Promise<void>;
    refreshExpenses: () => void;
    currency: string;
    setCurrency: (c: string) => void;
    darkMode: boolean;
    toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [currency, setCurrencyState] = useState<string>('$');
    const [darkMode, setDarkModeState] = useState<boolean>(false);

    const db = Database.getInstance();

    useEffect(() => {
        const init = async () => {
            await db.initDB();
            refreshExpenses();
            loadSettings();
        };
        init();
    }, []);

    const loadSettings = async () => {
        const curr = await db.getSetting('currency');
        if (curr) setCurrencyState(curr);

        const mode = await db.getSetting('darkMode');
        if (mode) setDarkModeState(mode === 'true');
    };

    const refreshExpenses = async () => {
        setLoading(true);
        const data = await db.getExpenses();
        setExpenses(data);
        setLoading(false);
    };

    const addExpense = async (expense: Omit<Expense, 'id'>) => {
        await db.addExpense(expense);
        refreshExpenses();
    };

    const deleteExpense = async (id: number) => {
        await db.deleteExpense(id);
        refreshExpenses();
    };

    const updateExpense = async (expense: Expense) => {
        await db.updateExpense(expense);
        refreshExpenses();
    };

    const setCurrency = async (c: string) => {
        setCurrencyState(c);
        await db.saveSetting('currency', c);
    };

    const toggleDarkMode = async () => {
        const newMode = !darkMode;
        setDarkModeState(newMode);
        await db.saveSetting('darkMode', newMode.toString());
    };

    return (
        <AppContext.Provider
            value={{
                expenses,
                loading,
                addExpense,
                deleteExpense,
                updateExpense,
                refreshExpenses,
                currency,
                setCurrency,
                darkMode,
                toggleDarkMode,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
