export default function KPICard({ label, value, currency = 'PKR', trend }) {
    const formatted = typeof value === 'number'
        ? new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(value)
        : value

    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs text-textmain/60 mb-1">{label}</p>
            <p className="text-2xl font-medium text-textmain">
                {currency} {formatted}
            </p>
            {trend && (
                <span className={`text-xs ${trend > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}%
                </span>
            )}
        </div>
    )
}