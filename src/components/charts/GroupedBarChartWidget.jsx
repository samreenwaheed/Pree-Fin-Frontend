import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function GroupedBarChartWidget({ data, title, bars }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data} barGap={2} barCategoryGap="30%">
                    <XAxis dataKey="month" fontSize={11} />
                    <YAxis fontSize={11} tickFormatter={(v) => v >= 1000 ? `${v / 1000}0k` : v} />
                    <Tooltip formatter={(val) => `PKR ${val.toLocaleString()}`} />
                    <Legend
                        iconType="square"
                        wrapperStyle={{ fontSize: 11 }}
                        formatter={(val) => val.charAt(0).toUpperCase() + val.slice(1)}
                    />
                    {bars.map((bar) => (
                        <Bar
                            key={bar.dataKey}
                            dataKey={bar.dataKey}
                            name={bar.name}
                            fill={bar.color}
                            radius={[3, 3, 0, 0]}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}