import { motion } from 'framer-motion'
import { Plane } from 'lucide-react'

/**
 * Ambient, site-wide "cute but professional" background: a slow-drifting
 * flight path with a small plane that actually flies along it, plus soft
 * geometric travel marks. Kept behind all content (see App.jsx for why this
 * lives at the root instead of inside a page-transition wrapper).
 */
export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50/70 via-ivory to-ivory dark:from-teal-500/15 dark:via-teal-700 dark:to-teal-700 transition-colors duration-500" />

      {/* dashed flight path, animated stroke */}
      <svg
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-[150%] max-w-[1500px] opacity-40 dark:opacity-25"
        viewBox="0 0 1200 500"
        fill="none"
      >
        <motion.path
          id="flight-path"
          d="M -50 350 Q 300 50 600 220 T 1250 120"
          stroke="currentColor"
          className="text-teal-400 dark:text-coral-400"
          strokeWidth="2.5"
          strokeDasharray="2 14"
          strokeLinecap="round"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -160 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* a small plane flying loosely along the path, looping every ~14s */}
      <motion.div
        className="absolute text-coral-500 dark:text-coral-400"
        style={{ top: 0 }}
        animate={{
          left: ['-5%', '25%', '50%', '75%', '105%'],
          top: ['68%', '18%', '42%', '26%', '22%'],
          rotate: [12, -8, 10, -6, 4],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Plane size={18} className="drop-shadow-sm" />
      </motion.div>

      {/* floating geometric marks — visibly drifting, not just a static texture */}
      <motion.div
        className="absolute top-[14%] right-[12%] h-16 w-16 rounded-full border-2 border-coral-400/40"
        animate={{ y: [0, -22, 0], x: [0, 14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[58%] left-[7%] h-11 w-11 rounded-full border-2 border-gold-400/50"
        animate={{ y: [0, 18, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[16%] right-[24%] h-4 w-4 rounded-full bg-teal-400/50 dark:bg-coral-400/60"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[32%] left-[20%] h-3 w-3 rounded-full bg-coral-400/50"
        animate={{ y: [0, 16, 0], x: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* compass mark, slow independent rotation */}
      <motion.svg
        className="absolute bottom-[8%] left-[10%] h-24 w-24 opacity-30 dark:opacity-15"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="1" fill="none" className="text-ink dark:text-ivory-100" />
        <line x1="50" y1="8" x2="50" y2="20" stroke="currentColor" strokeWidth="1.5" className="text-coral-500" />
        <line x1="50" y1="80" x2="50" y2="92" stroke="currentColor" strokeWidth="1" className="text-ink dark:text-ivory-100" />
      </motion.svg>

      <div className="absolute inset-0 bg-grain" />
    </div>
  )
}
