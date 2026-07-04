export interface Transaction {
    id: string;
    date: string;
    description: string;
    category:
        | "Food"
        | "Rent"
        | "Utilities"
        | "Salary"
        | "Entertainment"
        | "Misc";
    amount: number;
    type: "income" | "expense";
}

export interface CategoryBudget {
    category: string;
    allocated: number;
}

export interface FinanceState {
    transactions: Transaction[];
    budgets: CategoryBudget[];
    addTransaction: (transaction: Omit<Transaction, "id">) => void;
    deleteTransaction: (id: string) => void;
    updateBudget: (category: string, amount: number) => void;
}
