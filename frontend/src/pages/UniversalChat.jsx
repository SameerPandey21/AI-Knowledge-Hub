import { Globe, MessageSquare, RotateCcw, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPublicBusinesses, sendUniversalMessage } from '../api/chat'
import ChatInput from '../components/chat/ChatInput'
import MessageBubble from '../components/chat/MessageBubble'
import Navbar from '../components/common/Navbar'

const suggestedPrompts = [
  'What are Acme Cafe opening hours and vegan milk options?',
  'Does Acme Cafe offer free delivery?',
  'What is the warranty policy for Swift Gadgets?',
  'Tell me about MedCare Dental Clinic hours',
]

function UniversalChat() {
  const [messages, setMessages] = useState([])
  const [businesses, setBusinesses] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    let active = true

    fetchPublicBusinesses()
      .then((list) => {
        if (active) {
          setBusinesses(list)
        }
      })
      .catch(() => {
        if (active) {
          setBusinesses([])
        }
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  async function handleSend(question) {
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question,
    }

    setMessages((current) => [...current, userMessage])
    setIsLoading(true)

    try {
      const result = await sendUniversalMessage(question)
      setMessages((current) => [
        ...current,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          content: result.answer,
          sources: result.sources,
        },
      ])
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: error.message || 'Unable to get an answer right now. Please try again.',
          sources: [],
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-6 pt-6 sm:px-6">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <Globe className="h-3.5 w-3.5" />
              Universal Public Knowledge Base
            </span>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ask any public business, get instant cited answers.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Public businesses are searchable right here. Private businesses stay hidden and are accessible only through their unique shareable link.
            </p>

            <div className="mt-8 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-left text-sm text-slate-700 shadow-xs transition-all hover:border-indigo-300 hover:bg-indigo-50/40 cursor-pointer"
                >
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            {businesses.length > 0 && (
              <div className="mt-8 w-full max-w-2xl">
                <p className="mb-2.5 text-xs font-medium uppercase tracking-wide text-slate-500">
                  Public businesses indexed right now
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {businesses.map((business) => (
                    <Link
                      key={business.id}
                      to={`/chat/${business.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                    >
                      <Sparkles className="h-3 w-3 text-indigo-500" />
                      {business.name}
                    </Link>
                  ))}
                  <Link
                    to="/chat/medcare-clinic"
                    className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-300 bg-slate-100 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900"
                  >
                    Try private link: MedCare
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 space-y-6 pb-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Globe className="h-3.5 w-3.5 text-indigo-600" />
                Searching {businesses.length} public businesses only
              </div>
              <button
                type="button"
                onClick={() => setMessages([])}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New chat
              </button>
            </div>

            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {isLoading && (
              <MessageBubble
                message={{ id: 'thinking', role: 'assistant', isThinking: true }}
              />
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        <div className="sticky bottom-4 pt-2">
          <ChatInput
            onSend={handleSend}
            disabled={isLoading}
            placeholder="Ask about Acme Cafe hours, delivery, Swift Gadgets warranty..."
          />
          <p className="mt-2 text-center text-[11px] text-slate-400">
            Mock AI mode active. Switch VITE_USE_MOCK_API=false to connect your live backend.
          </p>
        </div>
      </main>
    </div>
  )
}

export default UniversalChat
