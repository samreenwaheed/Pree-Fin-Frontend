// import { useForm } from 'react-hook-form'
// import Modal from '../ui/Modal'
// import Input from '../ui/Input'
// import Select from '../ui/Select'

// export default function FormModal({ isOpen, onClose, title, fields, onSubmit, defaultValues = {} }) {
//     const { register, handleSubmit, watch, reset, formState: { errors } } =
//         useForm({ defaultValues })

//     const submit = (data) => {
//         onSubmit(data)
//         reset()
//     }

//     return (
//         <Modal isOpen={isOpen} onClose={onClose} title={title}
//             onSave={handleSubmit(submit)}>
//             <form className="grid grid-cols-2 gap-4">
//                 {fields.map((f) => {
//                     if (f.visibleWhen) {
//                         const triggerVal = watch(f.visibleWhen.field)
//                         if (triggerVal !== f.visibleWhen.equals) return null
//                     }

//                     if (f.type === 'select') {
//                         return (
//                             <Select key={f.name} label={f.label} name={f.name}
//                                 options={f.options} register={register}
//                                 error={errors[f.name]} />
//                         )
//                     }

//                     return (
//                         <Input key={f.name} label={f.label} name={f.name}
//                             type={f.type || 'text'} register={register}

//                             error={errors[f.name]} />
//                     )

//                 })}
//             </form>
//         </Modal>
//     )
// }
import { useForm } from 'react-hook-form'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Textarea from '../ui/Textarea'

export default function FormModal({ isOpen, onClose, title, fields, onSubmit, defaultValues = {} }) {
    const { register, handleSubmit, watch, reset, formState: { errors } } =
        useForm({ defaultValues })

    const submit = (data) => {
        onSubmit(data)
        reset()
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}
            onSave={handleSubmit(submit)}>
            <form className="grid grid-cols-2 gap-4">
                {fields.map((f) => {
                    if (f.visibleWhen) {
                        const triggerVal = watch(f.visibleWhen.field)
                        if (triggerVal !== f.visibleWhen.equals) return null
                    }

                    if (f.type === 'select') {
                        return (
                            <Select key={f.name} label={f.label} name={f.name}
                                options={f.options} register={register}
                                error={errors[f.name]} />
                        )
                    }

                    if (f.type === 'textarea') {
                        return (
                            <Textarea key={f.name} label={f.label} name={f.name}
                                register={register}
                                error={errors[f.name]} />
                        )
                    }

                    return (
                        <Input key={f.name} label={f.label} name={f.name}
                            type={f.type || 'text'} register={register}

                            error={errors[f.name]} />
                    )

                })}
            </form>
        </Modal>
    )
}