import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#1A90D9', '#9B59B6', '#00BCD4', '#E91E8C', '#8E44AD']

export default function DonutChartGridLegend({ data, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-xs font-semibold text-textmain uppercase tracking-wide mb-3">
                {title}
            </p>

            <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={85}
                        startAngle={90}
                        endAngle={-270}
                    >
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* 2-column grid legend */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-3">
                {data.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-2 text-xs text-textmain/80">
                        <span
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ background: COLORS[i % COLORS.length] }}
                        />
                        <span>{d.name}</span>
                        <span className="font-semibold ml-auto">{d.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}