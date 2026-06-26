import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import DonutChartPaymentMethod from '../../components/charts/DonutChartPaymentMethod'
import DonutChartRollType from '../../components/charts/DonutChartRollType'
import {
    employeeColumns,
    employeeFormFields,
    getEmployeeKpis,
    employeePaymentMethodData,
    employeeByRollTypeData,
    rollTypeFilterOptions,
    employeeStatusFilterOptions,
} from '../../modules/employee.config'

const mockEmployees = [
    {
        employeeName: 'Ahmed Raza', rollType: 'Sales Offer', payroll: 35000,
        payDate: '2026-06-30', status: 'Active', paymentMethod: 'Cheque'
    },
    {
        employeeName: 'Sara Malik', rollType: 'Accountant', payroll: 45000,
        payDate: '2026-06-30', status: 'Active', paymentMethod: 'Bank Transfer'
    },
    {
        employeeName: 'Usman Ali', rollType: 'Delivery Support', payroll: 25000,
        payDate: '2026-06-30', status: 'Active', paymentMethod: 'Cash'
    },
]

export default function EmployeeList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockEmployees)
    const [view, setView] = useState('dashboard')

    const kpis = getEmployeeKpis(data)
    const totalEmployees = data.length

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Employee added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">Employee  Management</h1>
            </div>

            {view === 'dashboard' ? (
                <>
                    {/* Search + Filter bar */}
                    <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                        <input
                            placeholder="Search by  Employee Name"
                            className="border border-border rounded px-3 py-2 text-sm flex-1"
                        />
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {rollTypeFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <select className="border border-border rounded px-3 py-2 text-sm">
                            {employeeStatusFilterOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <Button onClick={() => setIsOpen(true)}>+ Add Employee</Button>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-3 gap-4">
                        {kpis.map((kpi) => (
                            <div key={kpi.label} className="bg-surface border border-border rounded p-4">
                                <p className="text-xs text-textmain/60 uppercase tracking-wide mb-2">
                                    {kpi.label}
                                </p>
                                {kpi.isCount ? (
                                    <p className="text-4xl font-bold text-textmain">
                                        {kpi.value}
                                    </p>
                                ) : (
                                    <p className="text-2xl font-semibold text-accent">
                                        PKR {Number(kpi.value).toLocaleString()}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DonutChartPaymentMethod
                            data={employeePaymentMethodData}
                            title="Employees ByPayment Methods"
                        />
                        <DonutChartRollType
                            data={employeeByRollTypeData}
                            title="Employeess by Roll Type"
                            centerLine1={String(totalEmployees)}
                            centerLine2="Employee"
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="flex justify-end">
                        <Button onClick={() => setIsOpen(true)}>+ Add Employee</Button>
                    </div>
                    <DataTable columns={employeeColumns} data={data} />
                </>
            )}

            {/* View toggle button — bottom */}
            <div className="flex justify-end">
                <Button
                    variant="secondary"
                    onClick={() => setView(view === 'dashboard' ? 'table' : 'dashboard')}
                >
                    {view === 'dashboard' ? 'View Table' : 'View Dashboard'}
                </Button>
            </div>

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Employees"
                fields={employeeFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}