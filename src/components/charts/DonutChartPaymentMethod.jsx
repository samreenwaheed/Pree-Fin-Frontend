import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#8B0000', '#D4A937', '#1A237E']
const PCT_COLORS = ['#E74C3C', '#D4A937', '#3D2BB5']

export default function DonutChartPaymentMethod({ data, title }) {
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
                        innerRadius={65}
                        outerRadius={95}
                        startAngle={90}
                        endAngle={-270}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* Bottom legend — colored % on right */}
            <div className="flex flex-col gap-2 mt-2">
                {data.map((d, i) => {
                    const pct = Math.round((d.value / total) * 100)
                    return (
                        <div key={d.name} className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2">
                                <span
                                    className="w-3 h-3 rounded-sm flex-shrink-0"
                                    style={{ background: COLORS[i % COLORS.length] }}
                                />
                                {d.name}
                            </span>
                            <span
                                className="font-bold text-sm"
                                style={{ color: PCT_COLORS[i % PCT_COLORS.length] }}
                            >
                                {pct}%
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}