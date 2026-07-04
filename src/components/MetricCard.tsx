interface MetricCardProps {
    title: string;
    amount: number;
    icon: React.ReactNode;
    variant: "neutral" | "success" | "danger";
}

export default function MetricCard({
    title,
    amount,
    icon,
    variant,
}: MetricCardProps) {
    const textColors = {
        neutral: "text-slate-200",
        success: "text-emerald-400",
        danger: "text-rose-400",
    };

    return (
        <div className="rounded-xl  border border-slate-800 bg-slate-900/50 p-6 blackdrop-blur-md">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">
                    {title}
                </span>
                <div
                    className={`p-2 rounded-lg bg-slate-800 ${textColors[variant]}`}
                >
                    {icon}
                </div>
            </div>
            <div className="mt-4">
                <h3
                    className={`text-2xl font-bold tracking-tight ${textColors[variant]}`}
                >
                    $
                    {amount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                    })}
                </h3>
            </div>
        </div>
    );
}
