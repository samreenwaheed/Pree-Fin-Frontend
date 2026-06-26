import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#F4A5A0', '#C0392B']

export default function DonutChartCenterLabel({ data, title, centerText }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <div className="relative" style={{ height: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-xs font-medium text-textmain/60 uppercase">{centerText}</p>
                </div>
            </div>
            <div className="flex flex-col gap-1.5 mt-2">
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