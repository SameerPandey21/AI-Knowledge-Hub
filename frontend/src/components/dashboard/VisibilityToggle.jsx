import { Globe, Lock } from 'lucide-react'

function VisibilityToggle({ visibility, onToggle, disabled = false }) {
  const isPublic = visibility === 'public'

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onToggle(isPublic ? 'private' : 'public')}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
        isPublic
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
          : 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
      }`}
    >
      {isPublic ? <Globe className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
      {isPublic ? 'Public' : 'Private'}
    </button>
  )
}

export default VisibilityToggle
