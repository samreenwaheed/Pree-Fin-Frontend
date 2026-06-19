import KPICard from '../../components/charts/KPICard'
import BarChartWidget from '../../components/charts/BarChartWidget'
import LineChartWidget from '../../components/charts/LineChartWidget'
import PieChartWidget from '../../components/charts/PieChartWidget'
import { dashboardMock } from '../../utils/mockData'

export default function Dashboard() {
    const { kpis, monthly, expenseBreakdown, profitTrend } = dashboardMock

    return (
        <div className="space-y-6">
            <h1 className="text-xl font-medium text-textmain">Dashboard</h1>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KPICard label="Total Inflow" value={kpis.totalInflow} />
                <KPICard label="Total Outflow" value={kpis.totalOutflow} />
                <KPICard label="Business Cash" value={kpis.businessCash} />
                <KPICard label="Owner Cash" value={kpis.ownerCash} />
                <KPICard label="Revenue" value={kpis.revenue} />
                <KPICard label="Expenses" value={kpis.expenses} />
                <KPICard label="Profit" value={kpis.profit} />
            </div>

            {/* Main bar chart */}
            <BarChartWidget data={monthly} title="Monthly Inflow vs Outflow" />

            {/* Two side-by-side charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <PieChartWidget data={expenseBreakdown} title="Expense Breakdown" />
                <LineChartWidget data={profitTrend} dataKey="profit" title="Profit Trend" />
            </div>
        </div>
    )
}