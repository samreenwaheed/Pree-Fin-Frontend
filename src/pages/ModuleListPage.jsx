import { useState } from 'react'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import FormModal from '../components/forms/FormModal'
import DataTable from '../components/tables/DataTable'

export default function ModuleListPage({ title, columns, formFields, initialData = [] }) {
    const [isOpen, setIsOpen] = useState(false)
    const [data, setData] = useState(initialData)

    const handleAdd = (formData) => {
        setData((prev) => [...prev, formData])
        toast.success(`${title} added successfully`)
        setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-medium text-textmain">{title}</h1>
                <Button onClick={() => setIsOpen(true)}>+ Add</Button>
            </div>

            <DataTable columns={columns} data={data} />

            <FormModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title={`Add ${title}`}
                fields={formFields}
                onSubmit={handleAdd}
            />
        </div>
    )
}