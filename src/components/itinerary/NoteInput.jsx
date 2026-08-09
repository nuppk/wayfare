import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StickyNote, Check } from 'lucide-react'

export default function NoteInput({ value, onSave }) {
  const [draft, setDraft] = useState(value || '')
  const [editing, setEditing] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  const commit = () => {
    onSave(draft)
    setEditing(false)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 1400)
  }

  return (
    <div className="mt-2">
      <AnimatePresence mode="wait">
        {editing ? (
          <motion.div
            key="editing"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <textarea
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commit}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) commit()
              }}
              placeholder="Add a note — confirmation numbers, reminders, ideas…"
              rows={2}
              className="w-full resize-none rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 px-3 py-2 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 focus:border-coral-400 outline-none transition-colors"
            />
          </motion.div>
        ) : (
          <motion.button
            key="display"
            onClick={() => setEditing(true)}
            className="flex w-full items-start gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-ink/5 dark:hover:bg-white/5 transition-colors"
          >
            <StickyNote size={14} className="mt-0.5 shrink-0 text-gold-500" />
            {value ? (
              <span className="text-ink-500 dark:text-ivory-100/70">{value}</span>
            ) : (
              <span className="text-ink-300/70 dark:text-ivory-100/40 italic">Add a note…</span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {justSaved && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 flex items-center gap-1 px-3 text-[11px] text-teal-500 dark:text-coral-400 font-medium"
          >
            <Check size={12} /> Note saved
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
