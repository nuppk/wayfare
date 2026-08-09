import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass, Map, Settings as SettingsIcon, LogOut } from 'lucide-react'

const links = [
  { to: '/dashboard', label: 'Explore', icon: Compass },
  { to: '/itinerary', label: 'Itinerary', icon: Map },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 dark:border-white/10 bg-ivory/80 dark:bg-teal-700/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-500 dark:bg-coral-500 text-white">
            <Compass size={16} />
          </div>
          <span className="font-display text-lg font-semibold text-ink dark:text-ivory-100">
            Wayfare
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 rounded-2xl bg-ink/5 dark:bg-white/5 p-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-ink-500 dark:text-ivory-100/70 hover:text-ink dark:hover:text-ivory-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-teal-500 dark:bg-coral-500"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <motion.span whileHover={{ scale: 1.2, rotate: -8 }} className="flex">
                      <Icon size={14} />
                    </motion.span>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-sm font-semibold text-ink-300 hover:text-coral-500 dark:text-ivory-100/50 dark:hover:text-coral-400 transition-colors"
        >
          <LogOut size={14} />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      </div>

      {/* mobile nav */}
      <nav className="flex md:hidden items-center justify-around border-t border-ink/8 dark:border-white/10 px-2 py-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 text-[11px] font-semibold ${
                isActive ? 'text-coral-500' : 'text-ink-300 dark:text-ivory-100/50'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
