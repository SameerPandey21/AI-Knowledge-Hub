import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowRight,
  Code2,
  FileCheck2,
  Globe,
  Link2,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import MagneticButton from '../components/common/MagneticButton'
import Navbar from '../components/common/Navbar'
import SmoothScroll from '../components/common/SmoothScroll'
import SpotlightCard from '../components/common/SpotlightCard'
import VantaBg from '../components/common/VantaBg'
import HowItWorks from '../components/landing/HowItWorks'
import ParallaxOrbs from '../components/landing/ParallaxOrbs'
import ProductShowcase from '../components/landing/ProductShowcase'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  'Multi-Tenant pgvector',
  'Universal Public Search',
  'Private Shareable Links',
  'Inline Source Citations',
  'Embeddable Widget',
  'Instant Access Toggles',
]

function Home() {
  const pageRef = useRef(null)

  useEffect(() => {
    const scope = pageRef.current

    if (!scope) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: 'power4.out' } })

      heroTimeline
        .from('.hero-badge', {
          y: 18,
          opacity: 0,
          scale: 0.92,
          duration: 0.65,
        })
        .from(
          '.hero-line-inner',
          {
            yPercent: 118,
            skewY: 3,
            opacity: 0,
            duration: 1.0,
            stagger: 0.12,
          },
          '-=0.38',
        )
        .from(
          '.hero-subtitle',
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
          },
          '-=0.58',
        )
        .from(
          '.hero-cta-item',
          {
            y: 22,
            opacity: 0,
            scale: 0.95,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.45',
        )
        .from(
          '.hero-float-pill',
          {
            scale: 0.85,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.55',
        )
        .from(
          '.hero-scroll-cue',
          {
            y: -10,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.3',
        )

      gsap.to('.hero-badge-float', {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.9,
      })

      gsap.to('.hero-pill-left', {
        y: -14,
        rotation: -1.5,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.hero-pill-right', {
        y: 12,
        rotation: 1.5,
        duration: 4.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.hero-scroll-arrow', {
        y: 6,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.hero-parallax-content', {
        y: -70,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })

      gsap.from('.bento-heading', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bento-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.bento-card', {
        y: 56,
        rotateX: 16,
        opacity: 0,
        transformPerspective: 1100,
        transformOrigin: 'center bottom',
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.cta-panel', {
        y: 48,
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })
    }, scope)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <SmoothScroll>
      <div ref={pageRef} className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar theme="dark" />

        <VantaBg className="hero-section min-h-screen">
          <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-16 pt-28 sm:px-6">
            <div className="hero-float-pill hero-pill-left pointer-events-none absolute left-[6%] top-[30%] hidden rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2.5 shadow-2xl backdrop-blur-xl xl:flex xl:items-center xl:gap-2.5 will-change-transform">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                <Globe className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-[11px] font-semibold text-white">Public Mode Active</p>
                <p className="text-[10px] text-slate-400">Indexed in Universal Chat</p>
              </div>
            </div>

            <div className="hero-float-pill hero-pill-right pointer-events-none absolute right-[6%] top-[38%] hidden rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2.5 shadow-2xl backdrop-blur-xl xl:flex xl:items-center xl:gap-2.5 will-change-transform">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                <Lock className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-[11px] font-semibold text-white">tenant_id Isolated</p>
                <p className="text-[10px] text-slate-400">Zero cross-tenant leakage</p>
              </div>
            </div>

            <div className="hero-parallax-content mx-auto max-w-4xl text-center will-change-transform">
              <div className="hero-badge-float mb-7 inline-block will-change-transform">
                <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-4 py-1.5 text-xs font-medium text-indigo-200 shadow-[0_0_24px_rgba(99,102,241,0.3)] backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                  Multi-Tenant + Universal AI Knowledge Hub
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.06] lg:text-[4.8rem]">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line-inner block will-change-transform">
                    Every business doc,
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line-inner block bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent will-change-transform">
                    answered in milliseconds
                  </span>
                </span>
              </h1>

              <p className="hero-subtitle mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Publish your PDFs and FAQs in one universal ChatGPT-style hub, or lock them behind a private shareable link and embeddable widget.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <div className="hero-cta-item">
                  <MagneticButton>
                    <Link to="/chat">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-white shadow-[0_0_40px_rgba(99,102,241,0.45)] hover:from-indigo-400 hover:to-violet-400"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Try Universal Chat
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </MagneticButton>
                </div>
                <div className="hero-cta-item">
                  <MagneticButton strength={0.22}>
                    <Link to="/register">
                      <Button
                        size="lg"
                        variant="secondary"
                        className="border-white/15 bg-slate-900/75 px-6 py-3 text-slate-100 backdrop-blur-md hover:border-white/30 hover:bg-slate-800/80"
                      >
                        Add Your Business
                      </Button>
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </div>

            <div className="hero-scroll-cue mt-20 flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-slate-400">
              <span>Scroll to explore</span>
              <ArrowDown className="hero-scroll-arrow h-4 w-4 text-indigo-400" />
            </div>
          </section>
        </VantaBg>

        <div className="relative overflow-x-clip">
          <ParallaxOrbs />

          <div className="relative z-10">
            <section className="border-y border-white/5 bg-slate-950/60 px-4 py-7 backdrop-blur-[2px]">
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 sm:gap-4">
                {capabilities.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <ProductShowcase />

            <section className="bento-section relative overflow-hidden border-t border-white/5 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:52px_52px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="bento-heading mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-400">
                Built like Linear &amp; Raycast
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Public discovery meets private control
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Every business gets fine-grained visibility without maintaining two separate AI systems.
              </p>
            </div>

            <div className="bento-grid mt-16 grid gap-5 md:grid-cols-6">
              <div className="bento-card md:col-span-4">
                <SpotlightCard className="h-full p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <Globe className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-medium text-emerald-300">
                      Public Mode
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    Universal AI Chat Discovery
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
                    Customers visit one ChatGPT-style interface and ask about menus, warranties, or policies across every public business — no links required.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Acme Cafe', 'Swift Gadgets', 'Cited Sources'].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-white/10 bg-slate-950/70 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>

              <div className="bento-card md:col-span-2">
                <SpotlightCard
                  glowColor="rgba(245, 158, 11, 0.22)"
                  className="h-full p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
                    <Lock className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-white">
                    Private Tenant Vault
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    Hide internal SOPs or clinic guides from global search instantly. Strictly isolated by <span className="font-mono text-amber-200">tenant_id</span>.
                  </p>
                </SpotlightCard>
              </div>

              <div className="bento-card md:col-span-2">
                <SpotlightCard
                  glowColor="rgba(56, 189, 248, 0.24)"
                  className="h-full p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Link2 className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-white">
                    Shareable Slug Links
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    Every tenant gets a dedicated URL ready for WhatsApp, email, or QR codes.
                  </p>
                  <p className="mt-5 rounded-lg border border-white/10 bg-slate-950/80 px-3 py-2 font-mono text-[11px] text-cyan-300">
                    /chat/acme-cafe
                  </p>
                </SpotlightCard>
              </div>

              <div className="bento-card md:col-span-4">
                <SpotlightCard
                  glowColor="rgba(139, 92, 246, 0.25)"
                  className="h-full p-7 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Code2 className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                      <Zap className="h-3 w-3 text-violet-300" />
                      1-Minute Embed
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    Copy-Paste Widget Snippet
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
                    Drop your isolated AI support assistant onto any website with a single iframe generated straight inside your dashboard settings.
                  </p>
                  <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-slate-950/90 p-3.5 font-mono text-[11px] text-indigo-200">
                    <code>{'<iframe src="/chat/your-business" width="100%" height="600" />'}</code>
                  </pre>
                </SpotlightCard>
              </div>

              <div className="bento-card md:col-span-3">
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                      <FileCheck2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">Verified Citations</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Every answer highlights the exact source document, snippet, and relevance score to reduce hallucinations.
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </div>

              <div className="bento-card md:col-span-3">
                <SpotlightCard glowColor="rgba(16, 185, 129, 0.22)" className="h-full p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">Per-Document Toggles</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Flip any single PDF or FAQ between Public and Private from the dashboard — zero re-uploads needed.
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>

        <HowItWorks />

        <section className="cta-section relative overflow-hidden border-t border-white/5 px-4 py-24 sm:px-6 lg:py-32">
          <div className="cta-panel relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-indigo-400/25 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 px-6 py-16 text-center shadow-[0_30px_100px_rgba(79,70,229,0.22)] sm:px-14">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Stop answering the same support questions twice.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Test Universal Chat live right now or launch your own tenant dashboard in under a minute.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton>
                  <Link to="/chat">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-white shadow-lg shadow-indigo-500/35 hover:from-indigo-400 hover:to-violet-400"
                    >
                      Try Universal Chat
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.22}>
                  <Link to="/chat/acme-cafe">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="border-white/15 bg-white/5 px-6 py-3 text-white hover:bg-white/10"
                    >
                      Open Acme Cafe Demo
                    </Button>
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-10 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
            <div className="flex items-center gap-2 text-slate-300">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span className="font-semibold">AI Knowledge Hub</span>
              <span className="text-slate-600">· Multi-Tenant Support AI</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link to="/chat" className="transition-colors hover:text-white">
                Universal Chat
              </Link>
              <Link to="/chat/acme-cafe" className="transition-colors hover:text-white">
                Demo Business
              </Link>
              <Link to="/login" className="transition-colors hover:text-white">
                Login
              </Link>
              <Link to="/register" className="transition-colors hover:text-white">
                Register
              </Link>
            </div>
          </div>
        </footer>
          </div>
        </div>
      </div>
    </SmoothScroll>
  )
}

export default Home
