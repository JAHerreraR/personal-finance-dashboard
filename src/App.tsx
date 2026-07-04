import { useFinanceStore } from "./store/useFinanceStore";
import { calculateTotals } from "./utils/financeHelpers";
import MetricCard from "./components/MetricCard";
import { Wallet, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import AnalyticsCharts from "./components/AnalyticsCharts";
import TransactionTable from "./components/TransactionTable";
import AddTransactionForm from "./components/AddTransactionForm";

export default function App() {
    const transactions = useFinanceStore((state) => state.transactions);
    const { totalIncome, totalExpenses, netBalance } =
        calculateTotals(transactions);
    return (
        <div className="min-h-screen bg-slate-950 p-6 text-slate-100 md:p-12">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-white">
                        Finance Dashboard
                    </h1>
                    <p className="text-slate-400">
                        Welcome back! Here is your current financial standing.
                    </p>
                </header>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-6">
                    <MetricCard
                        title="Net Account Balance"
                        amount={netBalance}
                        icon={<Wallet size={20} />}
                        variant="neutral"
                    />
                    <MetricCard
                        title="Total Monthly Income"
                        amount={totalIncome}
                        icon={<ArrowUpCircle size={20} />}
                        variant="success"
                    />
                    <MetricCard
                        title="Total Monthly Expenses"
                        amount={totalExpenses}
                        icon={<ArrowDownCircle size={20} />}
                        variant="danger"
                    />
                </div>
                <AnalyticsCharts />
                <TransactionTable />
                <AddTransactionForm />
            </div>
        </div>
    );
}
