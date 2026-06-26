import {
    BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

export default function StackedBarChartWidget({ data, title, bars }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data} barCategoryGap="35%">
                    <XAxis dataKey="month" fontSize={11} />
                    <YAxis fontSize={11} />
                    <Tooltip />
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
                            stackId="a"
                            radius={bar.top ? [3, 3, 0, 0] : [0, 0, 0, 0]}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}