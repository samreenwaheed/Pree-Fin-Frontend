import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../store/auth.store'
import { Input, Button } from '../../components/ui'

const schema = z.object({
    email: z.string().email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
})

export default function Login() {
    const navigate = useNavigate()
    const setAuth = useAuthStore((s) => s.setAuth)

    const { register, handleSubmit, formState: { errors, isSubmitting } } =
        useForm({ resolver: zodResolver(schema) })

    const onSubmit = async (data) => {
        await new Promise((r) => setTimeout(r, 600)) // fake network delay

        if (data.email === 'admin@pree.com' && data.password === '123456') {
            setAuth({ name: 'Admin' }, 'fake-jwt-token')
            toast.success('Logged in successfully')
            navigate('/dashboard')
        } else {
            toast.error('Invalid email or password')
        }
    }

    return (
        <div className="h-screen flex items-center justify-center bg-bgapp">
            <form onSubmit={handleSubmit(onSubmit)}
                className="bg-surface border border-border rounded-lg p-8 w-full max-w-sm">

                <h1 className="text-xl font-medium text-textmain mb-1">PREE FIN</h1>
                <p className="text-sm text-textmain/60 mb-6">Sign in to your account</p>

                <Input label="Email" name="email" type="email"
                    placeholder="admin@pree.com"
                    register={register} error={errors.email} />

                <Input label="Password" name="password" type="password"
                    placeholder="••••••••"
                    register={register} error={errors.password} />

                <div className="flex items-center justify-between mb-6 text-sm">
                    <label className="flex items-center gap-2 text-textmain/70">
                        <input type="checkbox" /> Remember me
                    </label>
                    <a href="#" className="text-primary">Forgot password?</a>
                </div>

                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                </Button>
            </form>
        </div>
    )
}