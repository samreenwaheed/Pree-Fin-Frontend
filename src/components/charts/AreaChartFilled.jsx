import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function AreaChartFilled({ data, dataKey, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={data}>
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} tickFormatter={(v) => `${v}%`} />
                    <Tooltip />
                    <Area type="monotone" dataKey={dataKey} stroke="#1D9ECB" fill="#1D9ECB" fillOpacity={0.3} strokeWidth={2} dot={{ fill: '#1D9ECB', r: 4 }} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}