import { useState } from 'react'
import {
    useReactTable, getCoreRowModel,
    getSortedRowModel, getPaginationRowModel,
    flexRender,
} from '@tanstack/react-table'

export default function DataTable({ columns, data, onEdit, onDelete, pageSize = 10 }) {
    const [sorting, setSorting] = useState([])

    const table = useReactTable({
        data, columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize } },
    })

    if (!data || data.length === 0) {
        return <p className="text-sm text-textmain/60 py-8 text-center">No records found</p>
    }

    return (
        <div>
            <table className="w-full text-sm border border-border rounded">
                <thead className="bg-bgapp">
                    {table.getHeaderGroups().map(hg => (
                        <tr key={hg.id}>
                            {hg.headers.map(h => (
                                <th key={h.id} onClick={h.column.getToggleSortingHandler()}
                                    className="text-left px-3 py-2 font-medium cursor-pointer">
                                    {flexRender(h.column.columnDef.header, h.getContext())}
                                    {h.column.getIsSorted() === 'asc' ? ' ▲' : h.column.getIsSorted() === 'desc' ? ' ▼' : ''}
                                </th>
                            ))}
                            <th className="px-3 py-2">Actions</th>
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map(row => (
                        <tr key={row.id} className="border-t border-border">
                            {row.getVisibleCells().map(cell => (
                                <td key={cell.id} className="px-3 py-2">
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                            <td className="px-3 py-2 space-x-2">
                                <button onClick={() => onEdit?.(row.original)} className="text-primary text-xs">Edit</button>
                                <button onClick={() => onDelete?.(row.original)} className="text-red-500 text-xs">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-between items-center mt-3 text-sm">
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}
                    className="px-3 py-1 border border-border rounded disabled:opacity-40">
                    Prev
                </button>
                <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}
                    className="px-3 py-1 border border-border rounded disabled:opacity-40">
                    Next
                </button>
            </div>
        </div>
    )
}