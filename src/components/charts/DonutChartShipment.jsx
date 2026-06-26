import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = [
    '#2E7D32', '#F5A623', '#E91E8C',
    '#1565C0', '#00BCD4', '#9E9E9E',
]

const renderLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent,
}) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.6
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
    if (percent < 0.03) return null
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

export default function DonutChartShipment({
    data, title, centerLine1, centerLine2,
}) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-4">
                {title}
            </p>

            <div className="flex items-center gap-6">
                {/* Left legend */}
                <div className="flex flex-col gap-3 min-w-[130px]">
                    {data.map((d, i) => (
                        <div key={d.name} className="flex items-center gap-2 text-xs text-textmain/80">
                            <span
                                className="w-3 h-3 rounded-sm flex-shrink-0"
                                style={{ background: COLORS[i % COLORS.length] }}
                            />
                            {d.name}
                        </div>
                    ))}
                </div>

                {/* Donut with center */}
                <div className="relative flex-1" style={{ height: 240 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={65}
                                outerRadius={105}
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

                    {/* Center text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-xl font-bold text-textmain leading-tight">
                            {centerLine1}
                        </p>
                        <p className="text-xs font-semibold text-textmain/60 uppercase tracking-wide">
                            {centerLine2}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}