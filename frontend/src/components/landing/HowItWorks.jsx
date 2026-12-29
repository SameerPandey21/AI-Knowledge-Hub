import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Database, Send, UploadCloud } from 'lucide-react'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    icon: UploadCloud,
    title: 'Upload Docs & FAQs',
    description:
      'Drop PDFs, policy guides, menus, or Markdown FAQs straight into your tenant workspace in seconds.',
    tag: 'PDF · TXT · MD',
  },
  {
    number: '02',
    icon: Database,
    title: 'AI Indexes with tenant_id',
    description:
      'Every chunk is embedded into pgvector tagged with your business tenant_id and Public/Private visibility flag.',
    tag: 'Isolated Vector Search',
  },
  {
    number: '03',
    icon: Send,
    title: 'Serve Public or Private Answers',
    description:
      'Appear automatically in Universal AI Chat, or share your unique /chat/slug link and embeddable widget.',
    tag: 'Instant Citations',
  },
]

function HowItWorks() {
  const sectionRef = useRef(null)
  const progressLineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const progressLine = progressLineRef.current

    if (!section) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.7,
            },
          },
        )
      }

      gsap.from('.workflow-step', {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.workflow-list',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })
    }, section)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-400">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From raw PDF to cited AI in three steps
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Clean multi-tenant retrieval architecture that keeps every business isolated while powering global public discovery.
          </p>
        </div>

        <div className="workflow-list relative mx-auto mt-16 max-w-3xl pl-12 sm:pl-16">
          <div className="absolute bottom-4 left-[19px] top-4 w-px bg-white/10 sm:left-[23px]" />
          <div
            ref={progressLineRef}
            className="absolute bottom-4 left-[19px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-400 via-violet-400 to-cyan-400 shadow-[0_0_16px_rgba(129,140,248,0.85)] will-change-transform sm:left-[22.5px]"
          />

          <div className="space-y-8">
            {steps.map((step) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="workflow-step relative">
                  <span className="absolute -left-12 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-indigo-400/50 bg-slate-950 font-mono text-xs font-bold text-indigo-300 shadow-[0_0_24px_rgba(99,102,241,0.45)] sm:-left-16 sm:h-12 sm:w-12 sm:text-sm">
                    {step.number}
                  </span>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/65 p-6 backdrop-blur-xl transition-colors hover:border-indigo-400/35">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                        {step.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
