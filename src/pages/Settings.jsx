import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, User, Globe, Shield, Check } from 'lucide-react'
import Navbar from '../components/layout/Navbar.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Toggle from '../components/ui/Toggle.jsx'
import Button from '../components/ui/Button.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useUser } from '../context/UserContext.jsx'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()
  const { user, updateProfile } = useUser()
  const [draft, setDraft] = useState({ name: user?.name || '', email: user?.email || '' })
  const [saved, setSaved] = useState(false)
  const [prefs, setPrefs] = useState({
    notifications: true,
    weeklyDigest: false,
    publicProfile: false,
  })

  const setPref = (key) => (val) => setPrefs((p) => ({ ...p, [key]: val }))

  const initials = (draft.name || 'Traveler')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'T'

  const saveProfile = () => {
    updateProfile(draft)
    setSaved(true)
    setTimeout(() => setSaved(false), 1600)
  }

  return (
    <PageTransition>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 pb-24 pt-10">
        <h1 className="font-display text-3xl font-semibold text-ink dark:text-ivory-100">
          Settings
        </h1>
        <p className="mt-1 text-sm text-ink-300 dark:text-ivory-100/60">
          Manage your account and how Wayfare looks and feels.
        </p>

        {/* Account */}
        <section className="mt-8 rounded-3xl border border-ink/8 dark:border-white/10 bg-white dark:bg-teal-600 p-6 shadow-soft">
          <div className="flex items-center gap-2 text-ink dark:text-ivory-100">
            <User size={16} />
            <h2 className="font-display text-lg font-semibold">Account</h2>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <motion.div
              key={initials}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-100 dark:bg-coral-500/20 font-display text-xl font-semibold text-coral-600 dark:text-coral-300"
            >
              {initials}
            </motion.div>
            <div>
              <p className="font-semibold text-ink dark:text-ivory-100">
                {draft.name || 'Traveler'}
              </p>
              <p className="text-xs text-ink-300 dark:text-ivory-100/50">
                {draft.email || 'No email on file yet'}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-ink-300 dark:text-ivory-100/50">Full name</label>
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 px-3 py-2 text-sm text-ink dark:text-ivory-100 outline-none focus:border-coral-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-300 dark:text-ivory-100/50">Email</label>
              <input
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="you@email.com"
                className="mt-1 w-full rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 px-3 py-2 text-sm text-ink dark:text-ivory-100 outline-none focus:border-coral-400"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Button variant="primary" onClick={saveProfile}>
              Save changes
            </Button>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-xs font-semibold text-teal-500 dark:text-coral-400"
              >
                <Check size={13} /> Saved
              </motion.span>
            )}
          </div>
        </section>

        {/* Appearance */}
        <section className="mt-6 rounded-3xl border border-ink/8 dark:border-white/10 bg-white dark:bg-teal-600 p-6 shadow-soft">
          <div className="flex items-center gap-2 text-ink dark:text-ivory-100">
            {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            <h2 className="font-display text-lg font-semibold">Appearance</h2>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-ivory-50 dark:bg-teal-700 p-4">
            <div>
              <p className="font-semibold text-sm text-ink dark:text-ivory-100">Dark mode</p>
              <p className="text-xs text-ink-300 dark:text-ivory-100/50 mt-0.5">
                {theme === 'dark' ? 'Currently on — easy on the eyes at night.' : 'Currently off — bright and airy.'}
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="relative h-9 w-16 rounded-full bg-ink/10 dark:bg-coral-500 transition-colors duration-300"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle dark mode"
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-soft text-teal-600"
                style={{ left: theme === 'dark' ? 32 : 4 }}
              >
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
                </motion.span>
              </motion.span>
            </button>
          </div>

          <div className="divide-y divide-ink/8 dark:divide-white/10 mt-2">
            <Toggle
              label="Push notifications"
              description="Get reminders before each planned event."
              checked={prefs.notifications}
              onChange={setPref('notifications')}
            />
            <Toggle
              label="Weekly trip digest"
              description="A Monday summary of upcoming plans."
              checked={prefs.weeklyDigest}
              onChange={setPref('weeklyDigest')}
            />
            <Toggle
              label="Public profile"
              description="Let friends see trips you mark as shareable."
              checked={prefs.publicProfile}
              onChange={setPref('publicProfile')}
            />
          </div>
        </section>

        {/* misc */}
        <section className="mt-6 rounded-3xl border border-ink/8 dark:border-white/10 bg-white dark:bg-teal-600 p-6 shadow-soft flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-ink dark:text-ivory-100">
            <Globe size={16} className="text-ink-300" />
            <span>Language & region</span>
          </div>
          <span className="text-xs text-ink-300 dark:text-ivory-100/50 font-mono">English (US)</span>
        </section>

        <section className="mt-4 flex items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-2 text-xs text-ink-300 dark:text-ivory-100/40">
            <Shield size={13} />
            <span>Your data stays with your account only.</span>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}
