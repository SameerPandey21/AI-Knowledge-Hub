import { LayoutDashboard, LogIn, LogOut, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import Button from './Button'

function Navbar({ theme = 'light' }) {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const isDark = theme === 'dark'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function handleLogout() {
    logout()
    navigate('/')
  }

  const navLinkClasses = isDark
    ? 'text-slate-300 hover:bg-white/10 hover:text-white'
    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'

  const headerClasses = isDark
    ? scrolled
      ? 'fixed inset-x-0 top-0 z-40 border-b border-indigo-400/20 bg-slate-950/75 shadow-[0_8px_32px_rgba(2,6,23,0.65)] backdrop-blur-2xl'
      : 'fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-slate-950/20 backdrop-blur-md'
    : 'sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl'

  return (
    <header className={`${headerClasses} transition-all duration-300`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className={`flex items-center gap-2.5 ${isDark ? 'text-white' : 'text-slate-900'}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/35">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight">AI Knowledge Hub</p>
            <p className={`hidden text-[11px] sm:block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Universal Support AI
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/chat"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${navLinkClasses}`}
          >
            Chat
          </Link>
          <Link
            to="/chat/acme-cafe"
            className={`hidden rounded-lg px-3 py-1.5 text-sm font-medium transition-colors md:inline-flex ${navLinkClasses}`}
          >
            Demo
          </Link>

          {isAuthenticated ? (
            <>
              <span
                className={`hidden text-xs lg:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
              >
                {user?.businessName}
              </span>
              <Link to="/dashboard/documents">
                <Button
                  variant="secondary"
                  size="sm"
                  className={isDark ? 'border-white/15 bg-white/10 text-white hover:bg-white/15' : ''}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className={isDark ? 'text-slate-300 hover:bg-white/10 hover:text-white' : ''}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className={isDark ? 'text-slate-300 hover:bg-white/10 hover:text-white' : ''}
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  size="sm"
                  className={
                    isDark
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-400 hover:to-violet-400'
                      : ''
                  }
                >
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
