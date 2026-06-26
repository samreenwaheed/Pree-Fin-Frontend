import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#6F2DA8', '#17A2B8', '#1DBFA3', '#E74C3C', '#D4A937']

export default function DonutChartSideLegend({ data, title, centerLine1, centerLine2 }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>
            <div className="flex items-center gap-6">
                {/* Donut */}
                <div className="relative" style={{ width: 180, height: 180, flexShrink: 0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={55}
                                outerRadius={85}
                                startAngle={90}
                                endAngle={-270}
                                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                labelLine={false}
                                fontSize={10}
                            >
                                {data.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    {/* Center text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-sm font-semibold text-textmain leading-tight">{centerLine1}</p>
                        <p className="text-[11px] text-textmain/50">{centerLine2}</p>
                    </div>
                </div>

                {/* Side legend */}
                <div className="flex flex-col gap-2">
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
            </div>
        </div>
    )
}