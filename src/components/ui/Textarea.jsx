export default function Textarea({ label, name, register, error, rows = 4 }) {
    return (
        <div className="col-span-2">
            <label className="block text-xs text-textmain/60 mb-1">{label}</label>
            <textarea
                {...register(name)}
                rows={rows}
                placeholder={label}
                className="w-full border border-border rounded px-3 py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {error && <p className="text-xs text-red-500 mt-1">{error.message || 'Required'}</p>}
        </div>
    )
}