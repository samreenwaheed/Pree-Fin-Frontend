const variants = {
    primary: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-transparent border border-border text-textmain',
    danger: 'bg-red-600 text-white hover:bg-red-700',
}

export default function Button({ children, variant = 'primary', onClick, type = 'button', disabled }) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`px-4 py-2 rounded text-sm font-medium transition-all disabled:opacity-50 ${variants[variant]}`}
        >
            {children}
        </button>
    )
}