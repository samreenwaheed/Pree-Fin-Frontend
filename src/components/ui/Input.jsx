export default function Input({ label, name, type = 'text', placeholder, register, error }) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-sm font-medium text-textmain mb-1">
                    {label}
                </label>
            )}
            <input
                type={type}
                placeholder={placeholder}
                {...register(name)}
                className={`w-full px-3 py-2 border rounded text-sm
          ${error ? 'border-red-500' : 'border-border'}`}
            />
            {error && (
                <p className="text-xs text-red-500 mt-1">{error.message}</p>
            )}
        </div>
    )
}