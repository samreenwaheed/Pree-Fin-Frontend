export default function Select({ label, name, options = [], register, error }) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-sm font-medium text-textmain mb-1">
                    {label}
                </label>
            )}
            <select
                {...register(name)}
                className={`w-full px-3 py-2 border rounded text-sm
          ${error ? 'border-red-500' : 'border-border'}`}
            >
                <option value="">Select...</option>
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error && (
                <p className="text-xs text-red-500 mt-1">{error.message}</p>
            )}
        </div>
    )
}