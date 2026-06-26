import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

// Order matches screenshot legend: Easypaisa, JazzCash, Cheque, Bank, Cash
const COLORS = {
    Easypaisa: '#C0392B',
    JazzCash: '#F5A623',
    Cheque: '#8E6FD8',
    Bank: '#2D7DAA',
    Cash: '#1DBFA3',
}

export default function PaymentMethodDonutChart({ title, data, centerLine1, centerLine2 }) {
    const activeCount = data.filter((d) => d.value > 0).length

    return (
        <div className="bg-surface border border-border rounded p-6">
            <p className="text-sm font-semibold text-textmain mb-4 uppercase tracking-wide">{title}</p>
            <div className="flex items-center justify-between gap-8">
                {/* Legend list */}
                <div className="flex flex-col gap-3 min-w-[160px]">
                    {data.map((d) => (
                        <div key={d.name} className="flex items-center justify-between gap-4 text-sm">
                            <span className="flex items-center gap-2 text-textmain/80">
                                <span
                                    className="w-3 h-3 rounded-sm inline-block"
                                    style={{ backgroundColor: COLORS[d.name] || '#999' }}
                                />
                                {d.name}
                            </span>
                            <span className="text-textmain/60">{d.percent}%</span>
                        </div>
                    ))}
                </div>

                {/* Donut */}
                <div className="relative" style={{ height: 200, width: 200, flexShrink: 0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={62}
                                outerRadius={95}
                                paddingAngle={2}
                                startAngle={90}
                                endAngle={-270}
                            >
                                {data.map((d) => (
                                    <Cell key={d.name} fill={COLORS[d.name] || '#999'} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-base font-semibold text-textmain">{centerLine1 ?? `${activeCount} Methods`}</p>
                        <p className="text-xs text-textmain/50">{centerLine2 ?? 'Active'}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}