import { motion } from 'framer-motion'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTrip } from '../../context/TripContext.jsx'

export default function DestinationCard({ destination, index }) {
  const navigate = useNavigate()
  const { openDestinationTrip } = useTrip()

  const openTrip = () => {
    openDestinationTrip(destination)
    navigate('/itinerary')
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onClick={openTrip}
      className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white dark:bg-teal-600 shadow-soft hover:shadow-lift transition-shadow duration-300"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />

        {/* boarding-pass code stamp — signature detail */}
        <div className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 font-mono text-[11px] tracking-widest text-teal-600">
          {destination.code}
        </div>
        <div className="absolute bottom-4 left-4 rounded-full bg-coral-500/90 backdrop-blur px-3 py-1 text-[11px] font-semibold text-white">
          {destination.tag}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-ink dark:text-ivory-100 leading-snug">
            {destination.title}
          </h3>
          <motion.div
            className="mt-1 shrink-0 rounded-full bg-ink/5 dark:bg-white/10 p-1.5 text-ink dark:text-ivory-100 group-hover:bg-coral-500 group-hover:text-white transition-colors"
            whileHover={{ rotate: 45 }}
          >
            <ArrowUpRight size={14} />
          </motion.div>
        </div>
        <p className="mt-1.5 text-sm text-ink-300 dark:text-ivory-100/60">{destination.tagline}</p>

        <div className="perforation-v h-px w-full my-4 text-ink-300 dark:text-ivory-100/30" style={{ height: '1px', width: '100%' }} />
        <div className="h-px w-full my-4 perforation text-ink-300/60 dark:text-ivory-100/20" />

        <div className="flex items-center gap-1.5 text-xs text-ink-300 dark:text-ivory-100/50">
          <MapPin size={13} />
          <span>{destination.days}-day itinerary ready to customize</span>
        </div>
      </div>
    </motion.article>
  )
}
