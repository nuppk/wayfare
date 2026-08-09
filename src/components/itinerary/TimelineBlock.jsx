import { motion } from 'framer-motion'
import { MapPin, Clock, X } from 'lucide-react'
import NoteInput from './NoteInput.jsx'

export default function TimelineBlock({ event, isLast, onUpdateNote, onRemove }) {
  return (
    <div className="relative flex gap-4">
      {/* time rail */}
      <div className="flex flex-col items-center">
        <div className="rounded-lg bg-teal-500 dark:bg-coral-500 px-2 py-1 font-mono text-[11px] font-semibold text-white whitespace-nowrap">
          {event.time}
        </div>
        {!isLast && (
          <div className="mt-1 w-px flex-1 bg-gradient-to-b from-ink/15 to-transparent dark:from-white/15" style={{ minHeight: '2.5rem' }} />
        )}
      </div>

      {/* event card */}
      <motion.div
        layout
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 12 }}
        transition={{ duration: 0.3 }}
        className="group relative mb-6 flex-1 rounded-2xl border border-ink/8 dark:border-white/10 bg-white dark:bg-teal-600 p-4 shadow-soft hover:shadow-lift transition-shadow"
      >
        <button
          onClick={onRemove}
          aria-label="Remove event"
          className="absolute right-3 top-3 rounded-full p-1 text-ink-300 opacity-0 hover:bg-ink/5 dark:hover:bg-white/10 group-hover:opacity-100 transition-opacity"
        >
          <X size={14} />
        </button>

        <h4 className="pr-6 font-display text-base font-semibold text-ink dark:text-ivory-100">
          {event.title}
        </h4>

        {event.location && (
          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-300 dark:text-ivory-100/60">
            <MapPin size={12} />
            <span>{event.location}</span>
          </div>
        )}

        <div className="h-px w-full my-3 perforation text-ink-300/50 dark:text-ivory-100/20" />

        <NoteInput value={event.note} onSave={onUpdateNote} />
      </motion.div>
    </div>
  )
}
