import { motion } from 'framer-motion'

export default function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="font-semibold text-ink dark:text-ivory-100 text-sm">{label}</p>
        {description && (
          <p className="text-ink-300 dark:text-ivory-100/50 text-xs mt-0.5">{description}</p>
        )}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${
          checked ? 'bg-coral-500' : 'bg-ink/15 dark:bg-white/15'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-soft"
          style={{ left: checked ? 24 : 4 }}
        />
      </button>
    </div>
  )
}
