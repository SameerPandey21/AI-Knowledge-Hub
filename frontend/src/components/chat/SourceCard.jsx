import { ArrowUpRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

function SourceCard({ source, showBusinessLink = true }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition-colors hover:border-indigo-200 hover:bg-indigo-50/40">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-xs border border-slate-200">
            <FileText className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-900">{source.title}</p>
            <p className="truncate text-[11px] text-slate-500">
              {source.businessName} · {source.fileName}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200">
          {source.relevance}%
        </span>
      </div>

      {source.snippet && (
        <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
          {source.snippet}
        </p>
      )}

      {showBusinessLink && source.businessSlug && (
        <Link
          to={`/chat/${source.businessSlug}`}
          className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 hover:text-indigo-700"
        >
          Open {source.businessName} chat
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  )
}

export default SourceCard
