import {
    AreaChart, Area, XAxis, YAxis, Tooltip,
    Legend, ResponsiveContainer,
} from 'recharts'

export default function DualAreaLineChart({ data, title, lines }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={data} margin={{ left: 10, right: 10 }}>
                    <XAxis dataKey="month" fontSize={11} />
                    <YAxis
                        fontSize={11}
                        tickFormatter={(v) => `Pkr ${v}`}
                        width={65}
                    />
                    <Tooltip formatter={(val) => `PKR ${val.toLocaleString()}`} />
                    <Legend
                        iconType="circle"
                        wrapperStyle={{ fontSize: 11 }}
                    />
                    {lines.map((line) => (
                        <Area
                            key={line.dataKey}
                            type="monotone"
                            dataKey={line.dataKey}
                            name={line.name}
                            stroke={line.stroke}
                            fill={line.fill}
                            fillOpacity={line.fillOpacity ?? 0.15}
                            strokeWidth={2}
                            dot={{ fill: line.stroke, r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    ))}
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}