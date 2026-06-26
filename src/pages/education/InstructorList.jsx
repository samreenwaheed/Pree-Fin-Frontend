import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartCentered from '../../components/charts/DonutChartCentered'
import {
    instructorColumns, instructorFormFields, getInstructorKpis,
    instructorByCourseData, payrollCostPerMonth,
} from '../../modules/instructor.config'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const mockInstructors = [
    { instructorId: 'INS-001', name: 'Usman Tariq', specialization: 'Full Stack Development', salaryType: 'Fixed', phone: '03001234567', email: 'usman@pree.com', status: 'active' },
    { instructorId: 'INS-002', name: 'Sana Malik', specialization: 'Graphic Design', salaryType: 'Per Course', phone: '03011234567', email: 'sana@pree.com', status: 'active' },
]

export default function InstructorList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockInstructors)
    const [view, setView] = useState('dashboard')

    const kpis = getInstructorKpis(data)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Instructor added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Instructor Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Instructor Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Speciality</option>
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            <option>Status</option>
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Course</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartCentered
                            data={instructorByCourseData}
                            title="Instructor by Course"
                            centerLine1="Instructor"
                            centerLine2={String(data.length)}
                        />

                        <div className="bg-surface border border-border rounded p-4">
                            <p className="text-sm font-medium text-textmain mb-3">Payroll Cost per Month</p>
                            <ResponsiveContainer width="100%" height={220}>
                                <BarChart data={payrollCostPerMonth}>
                                    <XAxis dataKey="month" fontSize={12} />
                                    <YAxis fontSize={12} />
                                    <Tooltip />
                                    <Bar dataKey="cost" fill="#D6336C" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Instructor</Button>
                    </div>
                    <DataTable columns={instructorColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Instructor"
                fields={instructorFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}