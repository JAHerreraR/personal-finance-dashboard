import { useMemo } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import { aggregateExpensesByCategory } from "../utils/financeHelpers";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Legend } from "recharts";

const COLORS = [
    "#f43f5e",
    "#38bdf8",
    "#a855f7",
    "#fb923c",
    "#f59e0b",
    "#64748b",
];

export default function AnalyticsCharts() {
    const transactions = useFinanceStore((state) => state.transactions);

    const categoryData = useMemo(() => {
        const rawData = aggregateExpensesByCategory(transactions);
        return rawData.map((item, index) => ({
            ...item,
            fill: COLORS[index % COLORS.length],
        }));
    }, [transactions]);

    if (categoryData.length === 0) {
        return (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-slate-400">
                No expense data found to generate visualization.
            </div>
        );
    }

    return (
        <div className="mt-8 rounded-xl bg-slate-900/50 border border-slate-800 p-6 backdrop-blur-md mb-6">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">
                Expense Distribution By Category
            </h2>
            <div className="h-75 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={4}
                            dataKey="value"
                            nameKey="name"
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#0f172a",
                                borderColor: "#334155",
                                borderRadius: "8px",
                            }}
                            itemStyle={{ color: "#f1f5f9" }}
                            formatter={(value: any) => {
                                const numbericValue = Number(value || 0);
                                return [
                                    `$${numbericValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
                                    "Spent",
                                ];
                            }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
