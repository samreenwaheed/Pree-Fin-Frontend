import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#2D1B69', '#E91E8C', '#C9B8F0']

const renderCustomLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent,
}) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.55
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)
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

export default function DonutChartSliceLabels({
    data, title, centerLine1, centerLine2,
}) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>

            {/* Donut with center text */}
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
                            label={renderCustomLabel}
                        >
                            {data.map((_, i) => (
                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
                    <p className="text-[10px] text-textmain/60 leading-tight">{centerLine1}</p>
                    <p className="text-sm font-semibold text-textmain leading-tight">{centerLine2}</p>
                </div>
            </div>

            {/* Bottom legend */}
            <div className="flex flex-col gap-1.5 mt-3">
                {data.map((d, i) => (
                    <div key={d.name} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-sm flex-shrink-0"
                                style={{ background: COLORS[i % COLORS.length] }}
                            />
                            {d.name}
                        </span>
                        <span className="font-semibold text-textmain">{d.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}