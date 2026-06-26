import {
    BarChart, Bar, XAxis, YAxis, Tooltip,
    Legend, ResponsiveContainer,
} from 'recharts'

export default function GroupedVerticalBarChart({ data, title, bars, xKey }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <ResponsiveContainer width="100%" height={280}>
                <BarChart
                    data={data}
                    barGap={3}
                    barCategoryGap="25%"
                    margin={{ top: 10 }}
                >
                    <XAxis dataKey={xKey} fontSize={11} />
                    <YAxis
                        fontSize={11}
                        tickFormatter={(v) => `${v}%`}
                        domain={[0, 100]}
                    />
                    <Tooltip formatter={(val) => `${val}%`} />
                    <Legend
                        iconType="square"
                        wrapperStyle={{ fontSize: 11 }}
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