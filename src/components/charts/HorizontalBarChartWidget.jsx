import {
    BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

export default function HorizontalBarChartWidget({ data, title, bars }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <ResponsiveContainer width="100%" height={280}>
                <BarChart
                    layout="vertical"
                    data={data}
                    margin={{ left: 10, right: 20 }}
                    barCategoryGap="25%"
                    barGap={3}
                >
                    <XAxis
                        type="number"
                        fontSize={11}
                        tickFormatter={(v) => `${v}%`}
                        domain={[0, 100]}
                    />
                    <YAxis
                        type="category"
                        dataKey="order"
                        fontSize={11}
                        width={55}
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
                            radius={[0, 3, 3, 0]}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}