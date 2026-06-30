import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartLabeled from '../../components/charts/DonutChartLabeled'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getCourses, createCourse } from '../../services/course.service'
import {
    courseColumns, courseFormFields, getCourseKpis,
    courseInstructorBreakdown, coursePayrollPerMonth,
    courseCategoryFilterOptions, courseStatusFilterOptions,
} from '../../modules/course.config'

const mockCourses = [
    { courseId: 'CRS-001', name: 'Web Development', category: 'Web Development', duration: '3 months', instructorId: 'INS-001', status: 'active' },
    { courseId: 'CRS-002', name: 'Graphic Design', category: 'Graphic Design', duration: '2 months', instructorId: 'INS-002', status: 'active' },
]

export default function CourseList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['course'],
        queryFn: getCourses,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getCourseKpis(data)
    const { mutate: handleAdd } = useMutation({
        mutationFn: createCourse,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['course'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Courses Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Courses Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {courseCategoryFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {courseStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Course</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartLabeled data={courseInstructorBreakdown} title="Instructor by Courses" />

                        <div className="bg-surface border border-border rounded p-4">
                            <p className="text-sm font-medium text-textmain mb-3">Payroll Cost per Month</p>
                            <ResponsiveContainer width="100%" height={220}>
                                <BarChart data={coursePayrollPerMonth}>
                                    <XAxis dataKey="month" fontSize={12} />
                                    <YAxis fontSize={12} tickFormatter={(v) => `Rs ${v / 1000}0`} />
                                    <Tooltip />
                                    <Bar dataKey="cost" fill="#2D1BE0" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Course</Button>
                    </div>
                    <DataTable columns={courseColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Courses"
                fields={courseFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}