import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import AreaChartFilled from '../../components/charts/AreaChartFilled'
import BarChartFlat from '../../components/charts/BarChartFlat'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getEnrollments, createEnrollment } from '../../services/enrollment.service'
import {
    enrollmentColumns, getEnrollmentFormFields, getEnrollmentKpis,
    revenueFromEnrollment, enrollmentByCourseName, enrollmentStatusData,
    enrollmentStatusFilterOptions,
} from '../../modules/enrollment.config'

// Yeh teen lists real modules se aane chahiye (Students, Courses, Instructors)
// Abhi mock — Week 2 mein backend connect hone par yeh useQuery se aayenge
const mockStudents = [{ studentId: 'STD-001' }, { studentId: 'STD-002' }]
const mockCourses = [{ courseId: 'CRS-001' }, { courseId: 'CRS-002' }]
const mockInstructors = [{ instructorId: 'INS-001' }, { instructorId: 'INS-002' }]

const mockEnrollments = [
    { enrollmentId: 'ENR-001', studentId: 'STD-001', courseId: 'CRS-001', instructorId: 'INS-001', agreedFee: 25000, paidFee: 15000, remainingFee: 10000, enrollmentDate: '2026-06-01', status: 'active' },
]

export default function EnrollmentList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['enrollment'],
        queryFn: getEnrollments,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getEnrollmentKpis(data)
    const formFields = getEnrollmentFormFields(mockStudents, mockCourses, mockInstructors)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createEnrollment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['enrollment'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Enrollment Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Student Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {enrollmentStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Enrollment</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <AreaChartFilled data={revenueFromEnrollment} dataKey="revenue" title="Revenue from Enrollment" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <BarChartFlat data={enrollmentByCourseName} dataKey="value" title="Enrollment by Course Name" />
                        <DonutChartWidget data={enrollmentStatusData} title="Student Status" />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Enrollment</Button>
                    </div>
                    <DataTable columns={enrollmentColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Enrollment"
                fields={formFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}