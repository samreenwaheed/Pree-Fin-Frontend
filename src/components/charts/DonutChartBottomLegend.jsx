import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#E91E8C', '#F5A623', '#1A237E']

export default function DonutChartBottomLegend({ data, title }) {
    const total = data.reduce((sum, d) => sum + d.value, 0)

    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>

            <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={60}
                        outerRadius={90}
                        startAngle={90}
                        endAngle={-270}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* Bottom legend with % */}
            <div className="flex flex-col gap-1.5 mt-2">
                {data.map((d, i) => {
                    const pct = Math.round((d.value / total) * 100)
                    return (
                        <div key={d.name} className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2">
                                <span
                                    className="w-3 h-3 rounded-full"
                                    style={{ background: COLORS[i % COLORS.length] }}
                                />
                                {d.name}
                            </span>
                            <span className="font-medium text-textmain">{pct}%</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}