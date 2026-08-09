import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Compass, Mail, Lock, User, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import { useUser } from '../context/UserContext.jsx'

export default function Auth() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [submitting, setSubmitting] = useState(false)
  const [fields, setFields] = useState({ name: '', email: '', password: '' })
  const navigate = useNavigate()
  const { signIn } = useUser()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    // Simulated auth — instant, frictionless transition into the app.
    // Whatever name/email is entered here is what shows up in Settings.
    setTimeout(() => {
      signIn({ name: mode === 'signup' ? fields.name : '', email: fields.email })
      navigate('/dashboard')
    }, 600)
  }

  return (
    <PageTransition>
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory dark:bg-teal-700 px-6 transition-colors duration-500">
        {/* ambient blobs */}
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-teal-100 dark:bg-teal-500/10 blur-3xl animate-driftSlow" />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-coral-100 dark:bg-coral-500/10 blur-3xl animate-drift" />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md rounded-4xl border border-ink/8 dark:border-white/10 bg-white/90 dark:bg-teal-600/90 backdrop-blur-xl p-8 shadow-lift"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              animate={{ rotate: [0, 8, 0, -8, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500 dark:bg-coral-500 text-white shadow-soft"
            >
              <Compass size={22} />
            </motion.div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-ink dark:text-ivory-100">
              {mode === 'login' ? 'Welcome back' : 'Start your journey'}
            </h1>
            <p className="mt-1 text-sm text-ink-300 dark:text-ivory-100/60">
              {mode === 'login'
                ? 'Sign in to pick up your trips where you left off.'
                : 'Create an account — no credit card, no fuss.'}
            </p>
          </div>

          {/* mode switch */}
          <div className="relative mt-6 flex rounded-2xl bg-ink/5 dark:bg-white/5 p-1">
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="relative flex-1 rounded-xl py-2 text-sm font-semibold z-10"
              >
                {mode === m && (
                  <motion.span
                    layoutId="auth-pill"
                    className="absolute inset-0 -z-10 rounded-xl bg-white dark:bg-teal-500 shadow-soft"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={mode === m ? 'text-ink dark:text-white' : 'text-ink-300 dark:text-ivory-100/50'}>
                  {m === 'login' ? 'Log in' : 'Sign up'}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <AnimatePresence mode="popLayout">
              {mode === 'signup' && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
                  <input
                    required
                    type="text"
                    value={fields.name}
                    onChange={(e) => setFields({ ...fields, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full rounded-2xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 py-3 pl-10 pr-4 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 focus:border-coral-400 outline-none transition-colors"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
              <input
                required
                type="email"
                value={fields.email}
                onChange={(e) => setFields({ ...fields, email: e.target.value })}
                placeholder="Email address"
                className="w-full rounded-2xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 py-3 pl-10 pr-4 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 focus:border-coral-400 outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
              <input
                required
                type="password"
                placeholder="Password"
                minLength={6}
                className="w-full rounded-2xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 py-3 pl-10 pr-4 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 focus:border-coral-400 outline-none transition-colors"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2" disabled={submitting}>
              {submitting ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
                />
              ) : (
                <>
                  {mode === 'login' ? 'Log in' : 'Create account'}
                  <ArrowRight size={15} />
                </>
              )}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-300 dark:text-ivory-100/40">
            By continuing you agree to Wayfare's Terms & Privacy Policy.
          </p>
        </motion.div>
      </div>
    </PageTransition>
  )
}
