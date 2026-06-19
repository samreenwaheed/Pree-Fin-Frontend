import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#2D1B69', '#F5A623', '#5DCAA5', '#D85A30', '#888780']

export default function DonutChartWidget({ data, title }) {
    return (
        <div className="bg-surface border border-border rounded p-4">
            <p className="text-sm font-medium text-textmain mb-3">{title}</p>
            <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                        {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}