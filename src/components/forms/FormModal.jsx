import { useForm } from 'react-hook-form'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Select from '../ui/Select'

export default function FormModal({
    isOpen,
    onClose,
    title,
    fields,
    onSubmit,
    defaultValues = {},
}) {
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm({ defaultValues })

    const submit = (data) => {
        onSubmit(data)
    }

    const handleClose = () => {
        reset()
        onClose()
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={title}
            onSave={handleSubmit(submit)}
        >
            <form className="grid grid-cols-2 gap-4">
                {fields.map((f) => {
                    if (f.visibleWhen) {
                        const triggerVal = watch(f.visibleWhen.field)
                        if (triggerVal !== f.visibleWhen.equals) return null
                    }

                    if (f.type === 'select') {
                        return (
                            <Select
                                key={f.name}
                                label={f.label}
                                name={f.name}
                                options={f.options}
                                register={register}
                                error={errors[f.name]}
                            />
                        )
                    }

                    if (f.type === 'textarea') {
                        return (
                            <div key={f.name} className="col-span-2 flex flex-col gap-1">
                                <label className="text-xs font-medium text-textmain/70 uppercase tracking-wide">
                                    {f.label}
                                </label>
                                <textarea
                                    {...register(f.name)}
                                    rows={4}
                                    className="border border-border rounded px-3 py-2 text-sm resize-none focus:outline-none focus:border-primary"
                                    placeholder={f.label}
                                />
                                {errors[f.name] && (
                                    <span className="text-xs text-red-500">
                                        {errors[f.name].message}
                                    </span>
                                )}
                            </div>
                        )
                    }

                    return (
                        <Input
                            key={f.name}
                            label={f.label}
                            name={f.name}
                            type={f.type || 'text'}
                            register={register}
                            error={errors[f.name]}
                        />
                    )
                })}
            </form>
        </Modal>
    )
}