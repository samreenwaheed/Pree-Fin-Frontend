import React from 'react';
import { lenderConfig } from '../../modules/lender.config';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Search, ChevronDown, Plus } from 'lucide-react';

export default function LenderPage() {
    const { pageTitle, kpis, chartData } = lenderConfig;

    return (
        <div className="p-6 bg-[#F7F7FA] min-h-screen font-sans text-[#1A1A2E]">
            {/* Top Header Section */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-bold tracking-wide uppercase text-[#2D1B69]">{pageTitle}</h1>
                <button className="bg-white border border-[#E5E5EC] px-4 py-2 rounded-[8px] text-xs font-semibold text-[#2D1B69] hover:bg-gray-50 transition shadow-sm">
                    View Table
                </button>
            </div>

            {/* Filter and Control Bar */}
            <div className="bg-white p-4 rounded-[8px] border border-[#E5E5EC] flex items-center gap-4 mb-6 shadow-sm">
                <div className="flex-1 max-w-xs relative">
                    <span className="text-[10px] text-gray-400 absolute top-1 left-3 uppercase font-bold tracking-wider">Search</span>
                    <input
                        type="text"
                        placeholder="Search by Lender Id"
                        className="w-full pt-4 pb-1 pl-3 pr-8 border border-[#E5E5EC] rounded-[6px] text-xs focus:outline-none focus:border-[#2D1B69]"
                    />
                    <Search className="w-4 h-4 text-gray-400 absolute bottom-2.5 right-3" />
                </div>

                <div className="w-48 relative">
                    <span className="text-[10px] text-gray-400 absolute top-1 left-3 uppercase font-bold tracking-wider">Status</span>
                    <select className="w-full pt-4 pb-1 pl-3 pr-8 border border-[#E5E5EC] rounded-[6px] text-xs appearance-none bg-white focus:outline-none focus:border-[#2D1B69]">
                        <option>status</option>
                        <option>Active</option>
                        <option>Settled</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute bottom-2.5 right-3 pointer-events-none" />
                </div>

                <button className="ml-auto bg-[#F5A623] text-white px-5 py-2.5 rounded-[6px] text-xs font-bold flex items-center gap-1 hover:bg-opacity-90 transition uppercase tracking-wider">
                    <Plus className="w-4 h-4 stroke-[3]" /> Add Lender
                </button>
            </div>

            {/* KPI Display Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {kpis.map((kpi) => (
                    <div key={kpi.id} className="bg-white p-5 rounded-[8px] border border-[#E5E5EC] shadow-sm">
                        <p className="text-[11px] font-bold text-gray-400 tracking-wider mb-2">{kpi.label}</p>
                        <h2 className="text-xl font-black text-[#F5A623]">
                            {kpi.prefix && <span className="text-sm font-bold text-gray-400 mr-1">{kpi.prefix}</span>}
                            {kpi.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Analytics Visualization Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Trend Line Chart Wrapper */}
                <div className="lg:col-span-2 bg-white p-5 rounded-[8px] border border-[#E5E5EC] shadow-sm">
                    <p className="text-xs font-bold text-[#1A1A2E] uppercase tracking-wider mb-4">Loan Balance Over Time</p>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData.lineChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F4" />
                                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} />
                                <Tooltip />
                                <Line type="monotone" dataKey="balance" stroke="#2D1B69" strokeWidth={3} dot={{ fill: '#2D1B69', radius: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Breakdown Allocation Pie Chart Wrapper */}
                <div className="bg-white p-5 rounded-[8px] border border-[#E5E5EC] shadow-sm flex flex-col">
                    <p className="text-xs font-bold text-[#1A1A2E] uppercase tracking-wider mb-4">Loan Breakdown by Type</p>
                    <div className="h-44 relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={chartData.pieChart} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={3} dataKey="value">
                                    {chartData.pieChart.map((entry, index) => (
                                        <Cell key={`cell-${index} `} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Custom Custom Legend to perfectly mirror Figma file list layout */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-auto pt-4 border-t border-gray-50">
                        {chartData.pieChart.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2 text-[11px] font-medium text-gray-700">
                                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
                                <span>{entry.name} {entry.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}