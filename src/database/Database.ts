
import SQLite from 'react-native-sqlite-storage';
import { Expense } from '../models/types';
import { Asset } from 'react-native-fs'; // not strictly needed here but might be for complex setup

SQLite.enablePromise(true);

const DB_NAME = "ExpenseTracker.db";
const DB_LOCATION = "default";

export class Database {
    private static instance: Database;
    private db: SQLite.SQLiteDatabase | null = null;

    private constructor() { }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public async initDB(): Promise<void> {
        try {
            this.db = await SQLite.openDatabase({ name: DB_NAME, location: DB_LOCATION });
            await this.createTables();
        } catch (error) {
            console.error("Database connection failed", error);
        }
    }

    private async createTables(): Promise<void> {
        if (!this.db) return;

        // Expenses Table
        const expensesTable = `
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        note TEXT
      );
    `;

        // Settings Table
        const settingsTable = `
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      );
    `;

        await this.db.executeSql(expensesTable);
        console.log("Expenses table created or exists");

        await this.db.executeSql(settingsTable);
        console.log("Settings table created or exists");

        // Initialize default settings if needed
        const currency = await this.getSetting('currency');
        if (!currency) await this.saveSetting('currency', '$');

        const darkMode = await this.getSetting('darkMode');
        if (!darkMode) await this.saveSetting('darkMode', 'false');
    }

    // --- Settings ---
    public async getSetting(key: string): Promise<string | null> {
        if (!this.db) return null;
        const [results] = await this.db.executeSql("SELECT value FROM settings WHERE key = ?", [key]);
        if (results.rows.length > 0) {
            return results.rows.item(0).value;
        }
        return null;
    }

    public async saveSetting(key: string, value: string): Promise<void> {
        if (!this.db) return;
        await this.db.executeSql("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", [key, value]);
    }

    // --- Expenses ---
    public async addExpense(expense: Omit<Expense, 'id'>): Promise<number> {
        if (!this.db) return -1;
        const { amount, category, date, note } = expense;
        // ensure amount is a number
        const amt = parseFloat(amount.toString());
        const [result] = await this.db.executeSql(
            "INSERT INTO expenses (amount, category, date, note) VALUES (?, ?, ?, ?)",
            [amt, category, date, note || '']
        );
        return result.insertId || -1;
    }

    public async getExpenses(limit = 100, offset = 0): Promise<Expense[]> {
        if (!this.db) return [];
        try {
            const query = `SELECT * FROM expenses ORDER BY date DESC LIMIT ? OFFSET ?`;
            const [results] = await this.db.executeSql(query, [limit, offset]);
            const expenses: Expense[] = [];
            for (let i = 0; i < results.rows.length; i++) {
                expenses.push(results.rows.item(i));
            }
            return expenses;
        } catch (e) {
            console.error(e);
            return [];
        }
    }

    public async getTotalExpenseToday(): Promise<number> {
        if (!this.db) return 0;
        const today = new Date().toISOString().split('T')[0];
        const [results] = await this.db.executeSql(
            "SELECT SUM(amount) as total FROM expenses WHERE date LIKE ?",
            [`${today}%`]
        );
        return results.rows.item(0).total || 0;
    }

    public async getTotalExpenseMonth(yearStr: string, monthStr: string): Promise<number> {
        // monthStr: '01' to '12'
        if (!this.db) return 0;
        const query = `${yearStr}-${monthStr}%`;
        const [results] = await this.db.executeSql(
            "SELECT SUM(amount) as total FROM expenses WHERE date LIKE ?",
            [query]
        );
        return results.rows.item(0).total || 0;
    }

    public async getCategoryReport(): Promise<{ category: string, total: number }[]> {
        if (!this.db) return [];
        // Get total per category for current month or all time? Let's assume all time for simplicity or create a filter.
        // Ideally user wants monthly report.
        // For now, let's do monthly (current month).
        const now = new Date();
        const year = now.getFullYear();
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const queryStr = `${year}-${month}%`;

        const [results] = await this.db.executeSql(
            "SELECT category, SUM(amount) as total FROM expenses WHERE date LIKE ? GROUP BY category",
            [queryStr]
        );

        const report: { category: string, total: number }[] = [];
        for (let i = 0; i < results.rows.length; i++) {
            report.push(results.rows.item(i));
        }
        return report;
    }

    public async getExpensesForExport(): Promise<Expense[]> {
        // Return all expenses for export
        if (!this.db) return [];
        const [results] = await this.db.executeSql("SELECT * FROM expenses ORDER BY date DESC");
        const expenses: Expense[] = [];
        for (let i = 0; i < results.rows.length; i++) {
            expenses.push(results.rows.item(i));
        }
        return expenses;
    }

    public async deleteExpense(id: number): Promise<void> {
        if (!this.db) return;
        await this.db.executeSql("DELETE FROM expenses WHERE id = ?", [id]);
    }

    public async updateExpense(expense: Expense): Promise<void> {
        if (!this.db) return;
        const { id, amount, category, date, note } = expense;
        await this.db.executeSql(
            "UPDATE expenses SET amount = ?, category = ?, date = ?, note = ? WHERE id = ?",
            [amount, category, date, note, id]
        );
    }
}
