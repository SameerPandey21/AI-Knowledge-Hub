import { Check, Code2, Copy, ExternalLink, Globe, Link2, Lock } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { updateBusinessSettings } from '../../api/documents'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'

function Settings() {
  const { user, updateUser } = useAuth()
  const [savingVisibility, setSavingVisibility] = useState(false)
  const [copiedTarget, setCopiedTarget] = useState('')
  const [feedback, setFeedback] = useState('')

  const shareableLink = `${window.location.origin}/chat/${user?.businessSlug}`
  const embedCode = `<iframe src="${shareableLink}" title="${user?.businessName} AI Support" width="100%" height="600" style="border: 1px solid #e2e8f0; border-radius: 12px;"></iframe>`

  async function handleVisibilityChange(nextVisibility) {
    if (nextVisibility === user?.visibility) {
      return
    }

    setSavingVisibility(true)
    setFeedback('')

    try {
      await updateBusinessSettings(user.businessId, { visibility: nextVisibility })
      updateUser({ visibility: nextVisibility })
      setFeedback(
        nextVisibility === 'public'
          ? 'Your business is now visible in Universal AI Chat.'
          : 'Your business is now private and accessible only via your direct link or widget.',
      )
    } finally {
      setSavingVisibility(false)
    }
  }

  async function handleCopy(text, target) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedTarget(target)
      setTimeout(() => setCopiedTarget(''), 2000)
    } catch {
      setCopiedTarget('')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings & Shareable Links</h1>
        <p className="mt-1 text-sm text-slate-600">
          Control tenant visibility, copy your unique chat URL, or embed the AI widget on your site.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">Business Visibility Mode</h2>
        <p className="mt-1 text-sm text-slate-600">
          Switching to Private removes your business from the main Universal AI Chat search immediately.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            {
              value: 'public',
              title: 'Public Mode',
              description: 'Customers can discover and ask questions in Universal AI Chat.',
              icon: Globe,
            },
            {
              value: 'private',
              title: 'Private Mode',
              description: 'Hidden from universal search. Accessible only with your unique link or widget.',
              icon: Lock,
            },
          ].map((option) => {
            const Icon = option.icon
            const active = user?.visibility === option.value

            return (
              <button
                key={option.value}
                type="button"
                disabled={savingVisibility}
                onClick={() => handleVisibilityChange(option.value)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer disabled:opacity-60 ${
                  active
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{option.title}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{option.description}</p>
                </div>
              </button>
            )
          })}
        </div>

        {feedback && (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            {feedback}
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Link2 className="h-5 w-5 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">Unique Shareable Chat Link</h2>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Share this direct URL with customers via WhatsApp, email, or your website menu.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            readOnly
            value={shareableLink}
            className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-700 focus:outline-none"
          />
          <Button
            variant="secondary"
            onClick={() => handleCopy(shareableLink, 'link')}
          >
            {copiedTarget === 'link' ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy link
              </>
            )}
          </Button>
          <Link to={`/chat/${user?.businessSlug}`}>
            <Button className="w-full sm:w-auto">
              Open chat
              <ExternalLink className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">Embeddable Widget Code</h2>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleCopy(embedCode, 'embed')}
          >
            {copiedTarget === 'embed' ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy code
              </>
            )}
          </Button>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Paste this snippet into any HTML page to embed your dedicated support assistant.
        </p>

        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          <code>{embedCode}</code>
        </pre>
      </section>
    </div>
  )
}

export default Settings
