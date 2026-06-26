export const categoryNameColumns = [
    { accessorKey: 'categoryName', header: 'Category Name' },
    { accessorKey: 'description', header: 'Description' },
    { accessorKey: 'relatedFields', header: 'Related Fields' },
]

export const categoryNameFormFields = [
    {
        name: 'categoryName', label: 'Category Name', type: 'select', required: true,
        options: [
            { label: 'Vendor', value: 'Vendor' },
            { label: 'Order', value: 'Order' },
            { label: 'Employee', value: 'Employee' },
            { label: 'Family', value: 'Family' },
            { label: 'Business', value: 'Business' },
        ]
    },
    { name: 'description', label: 'Description', type: 'text', required: true },
    { name: 'relatedFields', label: 'Related Fields', type: 'text' },
]