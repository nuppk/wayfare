import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-teal-500 text-ivory-100 hover:bg-teal-600 shadow-soft dark:bg-coral-500 dark:hover:bg-coral-600',
  secondary:
    'bg-ivory-50 text-ink border border-ink/10 hover:border-ink/20 dark:bg-teal-600 dark:text-ivory-100 dark:border-white/10',
  coral: 'bg-coral-500 text-ivory-100 hover:bg-coral-600 shadow-soft',
  ghost: 'bg-transparent text-ink hover:bg-ink/5 dark:text-ivory-100 dark:hover:bg-white/5',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as = 'button',
  ...props
}) {
  const Comp = motion[as] ?? motion.button
  return (
    <Comp
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-2.5 font-sans font-semibold text-sm transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )
}
