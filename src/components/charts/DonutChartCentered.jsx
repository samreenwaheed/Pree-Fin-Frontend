import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#2D1B69', '#378ADD', '#D4A937', '#1D9E75', '#7F77DD']

export default function DonutChartCentered({ data, title, centerLine1, centerLine2, legendPosition = 'bottom' }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-semibold text-textmain mb-3 text-center uppercase">{title}</p>
            <div className="relative" style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} startAngle={90} endAngle={-270}>
                            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-base font-semibold text-textmain">{centerLine1}</p>
                    {centerLine2 && <p className="text-[10px] text-textmain/50 tracking-wide">{centerLine2}</p>}
                </div>
            </div>

            <div className={`mt-3 flex flex-col gap-1.5 ${legendPosition === 'side' ? 'items-start' : ''}`}>
                {data.map((d, i) => (
                    <div key={d.name} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                            {d.name}
                        </span>
                        <span className="font-medium text-textmain">{d.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}