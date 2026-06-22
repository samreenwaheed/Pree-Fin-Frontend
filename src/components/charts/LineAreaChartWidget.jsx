import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function LineAreaChartWidget({ data, dataKey, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={data}>
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Area type="monotone" dataKey={dataKey} stroke="#2D1B69" fill="#2D1B69" fillOpacity={0.15} strokeWidth={2} dot={{ fill: '#2D1B69', r: 4 }} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}