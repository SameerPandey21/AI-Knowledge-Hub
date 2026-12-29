import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Navbar from '../components/common/Navbar'
import { useAuth } from '../hooks/useAuth'
import { validateLoginForm } from '../utils/validators'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [formValues, setFormValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectPath = location.state?.from || '/dashboard/documents'

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setServerError('')
  }

  function fillDemoAccount() {
    setFormValues({ email: 'demo@acmecafe.com', password: 'password123' })
    setErrors({})
    setServerError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateLoginForm(formValues)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setServerError('')

    try {
      await login(formValues)
      navigate(redirectPath, { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign in to manage your documents and AI visibility settings.
          </p>

          <button
            type="button"
            onClick={fillDemoAccount}
            className="mt-4 w-full rounded-lg border border-dashed border-indigo-300 bg-indigo-50 px-3 py-2 text-left text-xs text-indigo-700 transition-colors hover:bg-indigo-100 cursor-pointer"
          >
            Click to autofill demo owner: <span className="font-semibold">demo@acmecafe.com</span> /{' '}
            <span className="font-semibold">password123</span>
          </button>

          {serverError && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <Input
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@business.com"
              value={formValues.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="At least 6 characters"
              value={formValues.password}
              onChange={handleChange}
              error={errors.password}
            />

            <Button type="submit" className="w-full" size="lg" loading={isSubmitting}>
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New business owner?{' '}
            <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-700">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Login
