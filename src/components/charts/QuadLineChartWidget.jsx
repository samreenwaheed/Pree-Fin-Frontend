import { AreaChart, Area, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function QuadLineChartWidget({ data, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data}>
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} tickFormatter={(v) => `${v}%`} />
                    <Tooltip />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="totalOutflow" name="Total Outflow" stroke="#E74C3C" fill="#E74C3C" fillOpacity={0.15} strokeWidth={2} dot={{ fill: '#E74C3C', r: 3 }} />
                    <Line type="monotone" dataKey="businessExp" name="Business Exp." stroke="#27AE60" strokeWidth={2} dot={{ fill: '#27AE60', r: 3 }} />
                    <Line type="monotone" dataKey="personalExp" name="Personal Exp." stroke="#8E44AD" strokeWidth={2} dot={{ fill: '#8E44AD', r: 3 }} />
                    <Line type="monotone" dataKey="personalExp2" name="Personal Exp." stroke="#17A2B8" strokeWidth={2} dot={{ fill: '#17A2B8', r: 3 }} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}