import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../../components/ui/Button'
import FormModal from '../../components/forms/FormModal'
import DataTable from '../../components/tables/DataTable'
import { categoryNameColumns, categoryNameFormFields } from '../../modules/categoryName.config'

const mockCategories = [
    { categoryName: 'Vendor', description: 'Expense or payment related to vendor', relatedFields: 'Shows Vendor Name dropdown' },
    { categoryName: 'Order', description: 'Expense related to a customer order', relatedFields: 'Shows Order Name dropdown' },
    { categoryName: 'Employee', description: 'Expense related to employee', relatedFields: 'Shows Employee Name dropdown' },
    { categoryName: 'Family', description: 'Personal family expense', relatedFields: 'Shows Family Member Name dropdown' },
    { categoryName: 'Business', description: 'General business expense', relatedFields: 'Shows Business Expense Type dropdown' },
]

export default function CategoryNameList() {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(mockCategories)
    const [search, setSearch] = useState('')

    const filtered = data.filter(r =>
        r.categoryName.toLowerCase().includes(search.toLowerCase())
    )

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success('Category added successfully')
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-medium text-textmain">Category Name</h1>

            <div className="bg-surface border border-border rounded p-4">
                <p className="text-xs text-textmain/50 uppercase tracking-wide mb-2">Search</p>
                <div className="flex gap-3 items-center">
                    <input
                        placeholder="Search by Category Name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border border-border rounded px-3 py-2 text-sm flex-1"
                    />
                    <Button onClick={() => setIsOpen(true)}>+ Add Category</Button>
                </div>
            </div>

            <DataTable columns={categoryNameColumns} data={filtered} />

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add Category"
                fields={categoryNameFormFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}