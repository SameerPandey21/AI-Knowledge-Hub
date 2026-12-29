import { ArrowLeft, FileText, Globe, Lock, MessageSquare } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchBusinessBySlug, sendBusinessMessage } from '../api/chat'
import ChatInput from '../components/chat/ChatInput'
import MessageBubble from '../components/chat/MessageBubble'
import Button from '../components/common/Button'
import Navbar from '../components/common/Navbar'

function BusinessChat() {
  const { businessSlug } = useParams()
  const [business, setBusiness] = useState(null)
  const [loadingBusiness, setLoadingBusiness] = useState(true)
  const [businessError, setBusinessError] = useState('')
  const [messages, setMessages] = useState([])
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    let active = true
    setLoadingBusiness(true)
    setBusinessError('')
    setMessages([])

    fetchBusinessBySlug(businessSlug)
      .then((data) => {
        if (active) {
          setBusiness(data)
        }
      })
      .catch((error) => {
        if (active) {
          setBusiness(null)
          setBusinessError(error.message || 'Business not found.')
        }
      })
      .finally(() => {
        if (active) {
          setLoadingBusiness(false)
        }
      })

    return () => {
      active = false
    }
  }, [businessSlug])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isSending])

  async function handleSend(question) {
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question,
    }

    setMessages((current) => [...current, userMessage])
    setIsSending(true)

    try {
      const result = await sendBusinessMessage(businessSlug, question)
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
          content: error.message || 'Could not reach this knowledge base.',
          sources: [],
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-6 pt-6 sm:px-6">
        <Link
          to="/"
          className="mb-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Universal Chat
        </Link>

        {loadingBusiness ? (
          <div className="flex flex-1 items-center justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-3 border-indigo-600 border-t-transparent" />
          </div>
        ) : businessError || !business ? (
          <div className="mx-auto my-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <h1 className="text-xl font-semibold text-slate-900">Business not found</h1>
            <p className="mt-2 text-sm text-slate-600">
              No knowledge base exists for <span className="font-medium text-slate-900">{businessSlug}</span>.
            </p>
            <Link to="/" className="mt-5 inline-block">
              <Button>Go to Universal Chat</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-semibold text-slate-900">{business.name}</h1>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                        business.visibility === 'public'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-amber-200 bg-amber-50 text-amber-700'
                      }`}
                    >
                      {business.visibility === 'public' ? (
                        <Globe className="h-3 w-3" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {business.visibility === 'public' ? 'Public' : 'Private Link'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{business.description}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  <FileText className="h-3.5 w-3.5" />
                  {business.docCount} {business.docCount === 1 ? 'document' : 'documents'}
                </div>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <MessageSquare className="h-6 w-6" />
                </span>
                <h2 className="text-lg font-semibold text-slate-900">
                  Chat directly with {business.name}
                </h2>
                <p className="mt-1 max-w-md text-sm text-slate-600">
                  Responses here come strictly from {business.name}&apos;s uploaded knowledge base.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {[
                    `What are ${business.name} opening hours?`,
                    'What policies or FAQs do you have?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:border-indigo-300 hover:text-indigo-700 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 space-y-6 pb-6">
                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    showBusinessLink={false}
                  />
                ))}
                {isSending && (
                  <MessageBubble
                    message={{ id: 'thinking', role: 'assistant', isThinking: true }}
                    showBusinessLink={false}
                  />
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            <div className="sticky bottom-4 pt-2">
              <ChatInput
                onSend={handleSend}
                disabled={isSending}
                placeholder={`Ask ${business.name} a question...`}
              />
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default BusinessChat
