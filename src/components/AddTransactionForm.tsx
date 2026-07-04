import { useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import { PlusCircle } from "lucide-react";

type Categories =
    | "Food"
    | "Rent"
    | "Utilities"
    | "Salary"
    | "Entertainment"
    | "Misc";

export default function AddTransactionForm() {
    const addTransaction = useFinanceStore((state) => state.addTransaction);

    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState<"income" | "expense">("expense");
    const [category, setCategory] = useState<Categories>("Food");

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        if (!description.trim() || !amount || Number(amount) <= 0) {
            alert("Please fill out all fields with valid criteria.");
            return;
        }

        addTransaction({
            description,
            amount: Number(amount),
            type,
            category,
            date: new Date().toISOString().split("T")[0],
        });

        setDescription("");
        setAmount("");
    };

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <PlusCircle size={18} className="text-emerald-400" />
                Log New Transaction
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                        Description
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., Target grocery run"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="bg-slate-800/50 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                            Amount ($)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="bg-slate-800/50 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                            Type
                        </label>
                        <select
                            value={type}
                            onChange={(e) =>
                                setType(e.target.value as "income" | "expense")
                            }
                            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 focus:border-emerald-500 focus:outline-none transition-colors"
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                        Category
                    </label>
                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value as Categories)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 focus:border-emerald-500 focus:outline-none transition-colors"
                    >
                        <option value="Food">Food</option>
                        <option value="Rent">Rent</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Salary">Salary</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Misc">Misc</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="w-full bg-emerald-600 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-emerald-500 active:bg-emerald-700 transition-colors focus:outline-none cursor-pointer"
                >
                    Add Record
                </button>
            </form>
        </div>
    );
}
