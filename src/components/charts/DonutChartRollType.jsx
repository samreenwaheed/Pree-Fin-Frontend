import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#00BCD4', '#9B59B6', '#E91E8C', '#26C6DA', '#AB47BC']

const renderLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent,
}) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.55
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    if (percent < 0.04) return null
    return (
        <text
            x={x} y={y}
            fill="#fff"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={11}
            fontWeight={700}
        >
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    )
}

export default function DonutChartRollType({
    data, title, centerLine1, centerLine2,
}) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>

            {/* Donut + center text */}
            <div className="relative" style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={58}
                            outerRadius={90}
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

                {/* Center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-2xl font-bold text-accent leading-tight">
                        {centerLine1}
                    </p>
                    <p className="text-[11px] font-semibold text-textmain/60 uppercase tracking-wide">
                        {centerLine2}
                    </p>
                </div>
            </div>

            {/* 2-column grid legend */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3">
                {data.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-2 text-xs text-textmain/80">
                        <span
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ background: COLORS[i % COLORS.length] }}
                        />
                        {d.name}
                    </div>
                ))}
            </div>
        </div>
    )
}