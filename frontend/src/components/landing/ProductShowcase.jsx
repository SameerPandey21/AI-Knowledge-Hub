import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bot, CheckCircle2, FileText, Globe, Lock, Sparkles, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

gsap.registerPlugin(ScrollTrigger)

const previewDocs = [
  { name: 'Menu & Allergen Guide.pdf', type: 'PDF', mode: 'public', size: '1.8 MB' },
  { name: 'Catering & Delivery FAQ.md', type: 'FAQ', mode: 'public', size: '124 KB' },
  { name: 'Internal Barista SOP.pdf', type: 'PDF', mode: 'private', size: '940 KB' },
]

function ProductShowcase() {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const glowRef = useRef(null)
  const [activeTab, setActiveTab] = useState('universal')

  useEffect(() => {
    const section = sectionRef.current
    const frame = frameRef.current
    const glow = glowRef.current

    if (!section || !frame) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        {
          rotateX: 22,
          scale: 0.86,
          y: 80,
          opacity: 0.55,
          transformPerspective: 1400,
          transformOrigin: 'center top',
        },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'center 42%',
            scrub: 1,
          },
        },
      )

      if (glow) {
        gsap.fromTo(
          glow,
          { scale: 0.75, opacity: 0.25 },
          {
            scale: 1.15,
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'center 40%',
              scrub: 1,
            },
          },
        )
      }
    }, section)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-300">
            <Sparkles className="h-3 w-3" />
            Live Product Preview
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Two experiences. One knowledge engine.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Switch between the public Universal Chat and the business owner dashboard to see how instant isolation works.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl [perspective:1400px]">
          <div
            ref={glowRef}
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.45),rgba(139,92,246,0.18)_45%,transparent_72%)] blur-2xl will-change-transform"
          />

          <div
            ref={frameRef}
            className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 shadow-[0_40px_120px_rgba(2,6,23,0.9)] backdrop-blur-2xl will-change-transform"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/80 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 hidden rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400 sm:inline">
                  {activeTab === 'universal'
                    ? 'aiknowledgehub.app/chat'
                    : 'aiknowledgehub.app/dashboard/documents'}
                </span>
              </div>

              <div className="flex rounded-lg border border-white/10 bg-slate-900 p-1">
                {[
                  { id: 'universal', label: 'Universal Chat' },
                  { id: 'dashboard', label: 'Tenant Dashboard' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === 'universal' ? (
              <div className="grid gap-0 lg:grid-cols-[240px_1fr]">
                <aside className="hidden border-r border-white/10 bg-slate-950/40 p-4 lg:block">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Public Indexes
                  </p>
                  <div className="space-y-2">
                    {[
                      { name: 'Acme Cafe', docs: '2 public docs', active: true },
                      { name: 'Swift Gadgets', docs: '1 public doc', active: false },
                    ].map((biz) => (
                      <div
                        key={biz.name}
                        className={`rounded-xl border p-3 text-left ${
                          biz.active
                            ? 'border-indigo-400/40 bg-indigo-500/10'
                            : 'border-white/5 bg-white/[0.02]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-white">{biz.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{biz.docs}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border border-dashed border-amber-500/30 bg-amber-500/5 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                      <Lock className="h-3 w-3" />
                      MedCare Clinic
                    </div>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Hidden from universal search. Direct link only.
                    </p>
                  </div>
                </aside>

                <div className="space-y-5 p-5 sm:p-8">
                  <div className="flex justify-end gap-3">
                    <div className="max-w-md rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-3 text-sm text-white shadow-lg shadow-indigo-500/20">
                      Does Acme Cafe offer oat milk and free local delivery?
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
                      <User className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div className="flex-1 space-y-3">
                      <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-slate-200">
                        Yes! Acme Cafe offers oat milk, almond milk, and gluten-free sourdough daily from 8 AM to 11 PM. Orders above Rs. 500 qualify for free delivery within 5 km.
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {[
                          { title: 'Menu & Allergen Guide', match: '96%' },
                          { title: 'Catering & Delivery FAQ', match: '91%' },
                        ].map((source) => (
                          <div
                            key={source.title}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                              <span className="truncate text-xs font-medium text-slate-200">
                                {source.title}
                              </span>
                            </div>
                            <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                              {source.match}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white">Acme Cafe · Documents</h3>
                    <p className="text-xs text-slate-400">
                      Per-document visibility controls enforced at retrieval time.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    pgvector synced
                  </span>
                </div>

                <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-slate-950/60">
                  {previewDocs.map((doc) => (
                    <div
                      key={doc.name}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[10px] font-bold text-indigo-300">
                          {doc.type}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-100">{doc.name}</p>
                          <p className="text-xs text-slate-500">{doc.size} · Indexed</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          doc.mode === 'public'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                            : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                        }`}
                      >
                        {doc.mode === 'public' ? (
                          <Globe className="h-3 w-3" />
                        ) : (
                          <Lock className="h-3 w-3" />
                        )}
                        {doc.mode === 'public' ? 'Public' : 'Private'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
