export default function Modal({ isOpen, onClose, title, children, onSave }) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={onClose}>
            <div className="bg-surface rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}>

                {/* Header */}
                <div className="bg-primary text-white px-5 py-4 flex justify-between items-center rounded-t-lg">
                    <h2 className="text-base font-medium">{title}</h2>
                    <button onClick={onClose} className="text-white">✕</button>
                </div>

                {/* Body */}
                <div className="p-5">
                    {children}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 px-5 py-4 border-t border-border">
                    <button onClick={onClose} className="px-4 py-2 border border-border rounded text-sm">
                        Cancel
                    </button>
                    <button onClick={onSave} className="px-4 py-2 bg-primary text-white rounded text-sm">
                        Save
                    </button>
                </div>

            </div>
        </div>
    )
}