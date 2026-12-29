import { Globe, Lock } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Navbar from '../components/common/Navbar'
import { useAuth } from '../hooks/useAuth'
import { slugify } from '../utils/format'
import { validateRegisterForm } from '../utils/validators'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [formValues, setFormValues] = useState({
    name: '',
    businessName: '',
    email: '',
    password: '',
    visibility: 'public',
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const previewSlug = slugify(formValues.businessName) || 'your-business'

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setServerError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateRegisterForm(formValues)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setServerError('')

    try {
      await register(formValues)
      navigate('/dashboard/documents', { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to create your account. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Launch your AI knowledge base</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Create your tenant account and choose how customers find your answers.
          </p>

          {serverError && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <Input
              label="Full name"
              name="name"
              placeholder="e.g. Faizan Khan"
              value={formValues.name}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              label="Business name"
              name="businessName"
              placeholder="e.g. Roast & Beans Cafe"
              value={formValues.businessName}
              onChange={handleChange}
              error={errors.businessName}
              helperText={`Your direct chat link: /chat/${previewSlug}`}
            />

            <Input
              label="Work email"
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
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={formValues.password}
              onChange={handleChange}
              error={errors.password}
            />

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Default visibility mode</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {[
                  {
                    value: 'public',
                    title: 'Public Mode',
                    description: 'Searchable in Universal AI Chat',
                    icon: Globe,
                  },
                  {
                    value: 'private',
                    title: 'Private Mode',
                    description: 'Only via shareable link or widget',
                    icon: Lock,
                  },
                ].map((option) => {
                  const Icon = option.icon
                  const selected = formValues.visibility === option.value

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setFormValues((current) => ({ ...current, visibility: option.value }))
                      }
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          selected ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-semibold">{option.title}</p>
                        <p className="text-xs text-slate-500">{option.description}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={isSubmitting}>
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Register
