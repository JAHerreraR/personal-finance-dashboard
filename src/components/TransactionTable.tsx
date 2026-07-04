import { useMemo, useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import { Trash2 } from "lucide-react";

export default function TransactionTable() {
    const { transactions, deleteTransaction } = useFinanceStore();

    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [selectedType, setSelectedType] = useState<string>("all");

    const filteredTransactions = useMemo(() => {
        return transactions.filter((tx) => {
            const matchesCategory =
                selectedCategory === "all" || tx.category === selectedCategory;
            const matchesType =
                selectedType === "all" || tx.type === selectedType;
            return matchesCategory && matchesType;
        });
    }, [transactions, selectedCategory, selectedType]);

    const categories = [
        "Food",
        "Rent",
        "Utilities",
        "Salary",
        "Entertainment",
        "Misc",
    ];

    return (
        <div className="bg-slate-900/50 mt-8 rounded-xl border border-slate-800 p-6 mb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-200">
                    Transaction History
                </h2>
                <div className="flex flex-wrap gap-3">
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="bg-slate-700 rounded-lg border border-slate-700 px-3 py-1.5 text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                        <option value="all">All Types</option>
                        <option value="income">Income</option>
                        <option value="expense">Expenses</option>
                    </select>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-slate-700 rounded-lg border border-slate-700 px-3 py-1.5 text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                        <option value="all">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                    <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
                        <tr>
                            <th className="py-3 px-4">Date</th>
                            <th className="py-3 px-4">Description</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4 text-right">Amount</th>
                            <th className="py-3 px-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                        {filteredTransactions.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="py-8 text-center text-slate-500"
                                >
                                    No matching transactions found
                                </td>
                            </tr>
                        ) : (
                            filteredTransactions.map((tx) => (
                                <tr
                                    key={tx.id}
                                    className="hover:bg-slate-800/30 transition-colors"
                                >
                                    <td className="py-3.5 px-4 font-mono text-slate-400">
                                        {tx.date}
                                    </td>
                                    <td className="py-3.5 px-4 font-medium text-slate-200">
                                        {tx.description}
                                    </td>
                                    <td className="py-3.5 px-4">
                                        <span className="inline-flex items-center rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                                            {tx.category}
                                        </span>
                                    </td>
                                    <td
                                        className={`py-3.5 px-4 text-right font-semibold ${tx.type === "income" ? "text-emerald-400" : "text-rose-400"}`}
                                    >
                                        {tx.type === "income" ? "+" : "-"}$
                                        {tx.amount.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                        })}
                                    </td>
                                    <td className="py-3.5 px-4 text-center">
                                        <button
                                            onClick={() =>
                                                deleteTransaction(tx.id)
                                            }
                                            className="rounded p-1 text-slate-500 hover:bg-rose-950/30 hover:text-rose-400 transition-colors cursor-pointer"
                                            title="Delete entry"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
