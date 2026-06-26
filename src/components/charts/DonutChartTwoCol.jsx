import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

export default function DonutChartTwoCol({ data, title, colors }) {
    const COLORS = colors || [
        '#8B0000', '#D4A937', '#1A237E',
        '#9B59B6', '#00BCD4', '#E91E8C',
    ]

    const total = data.reduce((sum, d) => sum + d.value, 0)

    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>

            <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={58}
                        outerRadius={88}
                        startAngle={90}
                        endAngle={-270}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* 2-column legend with name + % */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-2">
                {data.map((d, i) => {
                    const pct = Math.round((d.value / total) * 100)
                    return (
                        <div key={d.name} className="flex items-center gap-1.5 text-xs text-textmain/80">
                            <span
                                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                style={{ background: COLORS[i % COLORS.length] }}
                            />
                            <span>{d.name}</span>
                            <span className="font-semibold ml-auto">{pct}%</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}