import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function BarChartWidget({ data, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <ResponsiveContainer width="100%" height={260}>
                <BarChart data={data}>
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="inflow" fill="#2D1B69" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="outflow" fill="#F5A623" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}