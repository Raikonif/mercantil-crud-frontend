import { useEffect } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useUiStore } from '../store/use-ui-store'

export function AppLayout() {
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-6 text-slate-900 dark:text-slate-100">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-700">
        <nav className="flex items-center gap-2 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded px-3 py-2 transition ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded px-3 py-2 transition ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`
            }
          >
            About
          </NavLink>
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
        >
          Theme: {theme}
        </button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
