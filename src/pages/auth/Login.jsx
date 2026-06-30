import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { useAuthStore } from '../../store/auth.store'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const setAuth = useAuthStore((s) => s.setAuth)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const res = await api.post('/auth/login', { email, password })
            setAuth(res.data.token, res.data.user)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-bgapp">
            <div className="bg-surface border border-border rounded-lg p-8 w-full max-w-md shadow-sm">
                <h1 className="text-2xl font-semibold text-primary mb-2">PREE FIN</h1>
                <p className="text-sm text-textmain/60 mb-6">Sign in to your account</p>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded px-3 py-2 mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-xs font-medium text-textmain/70 uppercase tracking-wide">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-border rounded px-3 py-2 mt-1 text-sm focus:outline-none focus:border-primary"
                            placeholder="admin@pree.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-textmain/70 uppercase tracking-wide">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-border rounded px-3 py-2 mt-1 text-sm focus:outline-none focus:border-primary"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white rounded py-2 text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-xs text-textmain/40 mt-4 text-center">
                    admin@pree.com / admin123
                </p>
            </div>
        </div>
    )
}