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

            {/* Main KPI grid — Business/Owner Cash REMOVED from here */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KPICard label="Total Inflow" value={kpis.totalInflow} />
                <KPICard label="Total Outflow" value={kpis.totalOutflow} />
                <KPICard label="Revenue" value={kpis.revenue} />
                <KPICard label="Profit" value={kpis.profit} />
            </div>

            {/* NEW today: Cash Pool Split */}
            <div className="border border-border rounded-lg p-4 bg-surface">
                <p className="text-xs text-textmain/50 mb-3 uppercase tracking-wide">Cash Pool Split</p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="border-r border-border pr-4">
                        <p className="text-xs text-textmain/60 mb-1">Business Cash</p>
                        <p className="text-2xl font-medium text-textmain">PKR {kpis.businessCash.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-textmain/60 mb-1">Owner Personal Cash</p>
                        <p className="text-2xl font-medium text-textmain">PKR {kpis.ownerCash.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* NEW today: Receivables & Payables */}
            <div>
                <p className="text-xs text-textmain/50 mb-2 uppercase tracking-wide">Receivables & Payables</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <KPICard label="Total Receivable" value={kpis.totalReceivable} />
                    <KPICard label="Total Payable" value={kpis.totalPayable} />
                    <KPICard label="Investor Payable" value={kpis.investorPayable} />
                    <KPICard label="Lender Payable" value={kpis.lenderPayable} />
                    <KPICard label="Vendor Payable" value={kpis.vendorPayable} />
                </div>
            </div>

            {/* Charts — unchanged from Day 5 */}
            <BarChartWidget data={monthly} title="Monthly Inflow vs Outflow" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <PieChartWidget data={expenseBreakdown} title="Expense Breakdown" />
                <LineChartWidget data={profitTrend} dataKey="profit" title="Profit Trend" />
            </div>
        </div>
    )
}