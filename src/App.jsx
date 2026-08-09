import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ItineraryPlanner from './pages/ItineraryPlanner.jsx'
import Settings from './pages/Settings.jsx'
import AnimatedBackground from './components/dashboard/AnimatedBackground.jsx'

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-ivory dark:bg-teal-700 transition-colors duration-500">
      {/*
        Rendered here, at the root — NOT inside the animated page-transition
        wrapper. Framer Motion applies an inline `transform` to animated
        elements even at rest, and any ancestor with a `transform` becomes
        the containing block for `position: fixed` descendants (a CSS
        quirk), which was silently breaking the background's fixed
        positioning. Keeping it a sibling of the routed pages fixes that.
      */}
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/itinerary" element={<ItineraryPlanner />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
