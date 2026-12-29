import { Bot, User } from 'lucide-react'
import SourceCard from './SourceCard'

function MessageBubble({ message, showBusinessLink = true }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end gap-3">
        <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-3 text-sm leading-relaxed text-white shadow-xs sm:max-w-[70%]">
          {message.content}
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
          <User className="h-4 w-4" />
        </span>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
        <Bot className="h-4 w-4" />
      </span>
      <div className="max-w-[88%] space-y-3 sm:max-w-[78%]">
        <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 shadow-xs">
          {message.isThinking ? (
            <div className="flex items-center gap-1.5 py-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:120ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:240ms]" />
            </div>
          ) : (
            <p>{message.content}</p>
          )}
        </div>

        {Array.isArray(message.sources) && message.sources.length > 0 && (
          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Sources ({message.sources.length})
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {message.sources.map((source) => (
                <SourceCard
                  key={source.id}
                  source={source}
                  showBusinessLink={showBusinessLink}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
