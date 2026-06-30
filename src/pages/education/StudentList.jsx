import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import KPICard from '../../components/charts/KPICard'
import DonutChartWidget from '../../components/charts/DonutChartWidget'
import DualLineChartWidget from '../../components/charts/DualLineChartWidget'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getStudents, createStudent } from '../../services/student.service'
import {
    studentColumns, studentFormFields, getStudentKpis,
    studentEnrollmentTrend, studentByCoursesData, studentStatusData,
    studentStatusFilterOptions,
} from '../../modules/student.config'

const mockStudents = [
    { studentId: 'STD-001', name: 'Ali Hamza', fatherName: 'Tariq Mehmood', joinDate: '2026-01-15', phone: '03001234567', email: 'ali@pree.com', gender: 'Male', status: 'active' },
    { studentId: 'STD-002', name: 'Fatima Noor', fatherName: 'Ahmed Noor', joinDate: '2026-02-10', phone: '03021234567', email: 'fatima@pree.com', gender: 'Female', status: 'active' },
]

export default function StudentList() {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient()
    const { data = [], isLoading } = useQuery({
        queryKey: ['student'],
        queryFn: getStudents,
    })
    if (isLoading) return <div className="p-4">Loading...</div>
    const [view, setView] = useState('dashboard')

    const kpis = getStudentKpis(data)

    const { mutate: handleAdd } = useMutation({
        mutationFn: createStudent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['student'] })
            toast.success('Added successfully')
            setIsOpen(false)
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Error'),
    })
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Student Management</h1>
                <Button variant="secondary" onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}>
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            {view === 'dashboard' ? (
                <>
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input placeholder="Search by Student Id" className="border border-border rounded px-3 py-2 text-sm flex-1" />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {studentStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Course</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => <KPICard key={kpi.label} label={kpi.label} value={kpi.value} />)}
                    </div>

                    <DualLineChartWidget
                        data={studentEnrollmentTrend}
                        title="Student Enrollment Trend"
                        lines={[
                            { dataKey: 'activeStudents', name: 'Active Students', color: '#F5A623' },
                            { dataKey: 'newEnrollments', name: 'New Enrollments', color: '#2D1B69' },
                        ]}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartWidget data={studentByCoursesData} title="Student by Courses" />
                        <DonutChartWidget data={studentStatusData} title="Student Status" />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Student</Button>
                    </div>
                    <DataTable columns={studentColumns} data={data} />
                </>
            )}

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Student"
                fields={studentFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}