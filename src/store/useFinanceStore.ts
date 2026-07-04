import { create } from "zustand";
import { type Transaction, type FinanceState } from "../types/finance";

const initialTransactions: Transaction[] = [
    {
        id: "1",
        date: "2026-07-01",
        description: "Monthly Salary",
        category: "Salary",
        amount: 5000,
        type: "income",
    },
    {
        id: "2",
        date: "2026-07-02",
        description: "Apartment Rent",
        category: "Rent",
        amount: 1500,
        type: "expense",
    },
    {
        id: "3",
        date: "2026-07-02",
        description: "Grocery Store Run",
        category: "Food",
        amount: 180,
        type: "expense",
    },
    {
        id: "4",
        date: "2026-07-03",
        description: "Electric Bill",
        category: "Utilities",
        amount: 95,
        type: "expense",
    },
    {
        id: "5",
        date: "2026-07-03",
        description: "Movie Night Out",
        category: "Entertainment",
        amount: 45,
        type: "expense",
    },
];

const initialBudgets = [
    { category: "Food", allocated: 500 },
    { category: "Rent", allocated: 1500 },
    { category: "Utilities", allocated: 250 },
    { category: "Entertainment", allocated: 300 },
];

export const useFinanceStore = create<FinanceState>((set) => ({
    transactions: initialTransactions,
    budgets: initialBudgets,

    addTransaction: (newTx) =>
        set((state) => ({
            transactions: [
                { ...newTx, id: crypto.randomUUID() },
                ...state.transactions,
            ],
        })),

    deleteTransaction: (id) =>
        set((state) => ({
            transactions: state.transactions.filter((tx) => tx.id !== id),
        })),

    updateBudget: (category, amount) =>
        set((state) => ({
            budgets: state.budgets.map((b) =>
                b.category === category ? { ...b, allocated: amount } : b,
            ),
        })),
}));
