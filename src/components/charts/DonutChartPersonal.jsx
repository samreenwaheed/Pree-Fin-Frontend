import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#8B0000', '#D4A937', '#9B59B6', '#1A6B8A', '#00BCD4']

const renderLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent,
}) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.6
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

export default function DonutChartPersonal({ data, title, centerText }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-4">
                {title}
            </p>

            <div className="flex items-center gap-8">
                {/* Left legend */}
                <div className="flex flex-col gap-3 min-w-[120px]">
                    {data.map((d, i) => (
                        <div key={d.name} className="flex items-center gap-2 text-sm text-textmain/80">
                            <span
                                className="w-3 h-3 rounded-sm flex-shrink-0"
                                style={{ background: COLORS[i % COLORS.length] }}
                            />
                            {d.name}
                        </div>
                    ))}
                </div>

                {/* Donut with center */}
                <div className="relative flex-1" style={{ height: 260 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={68}
                                outerRadius={115}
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
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <p className="text-lg font-bold text-textmain">
                            {centerText}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}