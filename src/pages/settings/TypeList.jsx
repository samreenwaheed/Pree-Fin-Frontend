import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import {
    expenseTypeColumns,
    expenseTypeFormFields,
} from '../../modules/type.config'

const mockExpenseTypes = [
    {
        categoryName: 'Vendor',
        description: 'Expense or payment related to vendor',
        relatedFields: 'Shows Vendor Name dropdown',
    },
    {
        categoryName: 'Order',
        description: 'Expense related to a customer order',
        relatedFields: 'Shows Order Name dropdown',
    },
    {
        categoryName: 'Employee',
        description: 'Expense related to employee',
        relatedFields: 'Shows Employee Name dropdown',
    },
    {
        categoryName: 'Family',
        description: 'Personal family expense',
        relatedFields: 'Shows Family Member Name dropdown',
    },
    {
        categoryName: 'Business',
        description: 'General business expense',
        relatedFields: 'Shows Business Expense Type dropdown',
    },
]

export default function ExpenseTypeList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockExpenseTypes)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Category added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <h1 className="text-xl font-medium text-textmain">Category Name</h1>

            {/* Search bar */}
            <div className="flex justify-between items-center bg-surface border border-border rounded p-4 gap-4">
                <input
                    placeholder="Search by Category Name"
                    className="border border-border rounded px-3 py-2 text-sm flex-1"
                />
                <Button onClick={() => setIsOpen(true)}>+ Add Category</Button>
            </div>

            {/* Custom Table — gray header, no striping */}
            <div className="bg-surface border border-border rounded overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-100 border-b border-border">
                            {expenseTypeColumns.map((col) => (
                                <th
                                    key={col.accessorKey}
                                    className="text-left px-6 py-4 text-xs font-semibold text-textmain uppercase tracking-wide"
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, idx) => (
                            <tr
                                key={idx}
                                className="border-b border-border last:border-0 hover:bg-bgapp/50"
                            >
                                <td className="px-6 py-5 font-medium text-textmain">
                                    {row.categoryName}
                                </td>
                                <td className="px-6 py-5 text-textmain/70">
                                    {row.description}
                                </td>
                                <td className="px-6 py-5 text-textmain/70">
                                    {row.relatedFields}
                                </td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-textmain/40 text-sm">
                                    No categories found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Category"
                fields={expenseTypeFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}