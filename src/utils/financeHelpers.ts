import { type Transaction } from "../types/finance";

export const calculateTotals = (transactions: Transaction[]) => {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((tx) => {
        if (tx.type === "income") {
            totalIncome += tx.amount;
        } else {
            totalExpenses += tx.amount;
        }
    });

    const netBalance = totalIncome - totalExpenses;

    return {
        totalIncome,
        totalExpenses,
        netBalance,
    };
};

export const aggregateExpensesByCategory = (transactions: Transaction[]) => {
    const expenseMap: Record<string, number> = {};

    transactions.forEach((tx) => {
        if (tx.type === "expense") {
            expenseMap[tx.category] =
                (expenseMap[tx.category] || 0) + tx.amount;
        }
    });

    return Object.entries(expenseMap).map(([name, value]) => ({
        name,
        value,
    }));
};
