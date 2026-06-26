import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#00BCD4', '#9B59B6', '#E91E8C', '#26C6DA', '#AB47BC']

const renderLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent,
}) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.58
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    if (percent < 0.04) return null
    return (
        <text
            x={x} y={y}
            fill="#fff"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={10}
            fontWeight={700}
        >
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    )
}

export default function DonutChartMemberSlice({ data, title }) {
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
                        innerRadius={55}
                        outerRadius={85}
                        startAngle={90}
                        endAngle={-270}
                        labelLine={false}
                        label={renderLabel}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* 2-col legend */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-2">
                {data.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-1.5 text-xs text-textmain/80">
                        <span
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                            style={{ background: COLORS[i % COLORS.length] }}
                        />
                        {d.name}
                    </div>
                ))}
            </div>
        </div>
    )
}