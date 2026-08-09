import { createContext, useContext, useState } from 'react'
import { seedItinerary } from '../data/mockData.js'

const TripContext = createContext(null)

const DEMO_TRIP_ID = 'trip-kyoto-demo'

const initialTrips = {
  [DEMO_TRIP_ID]: {
    id: DEMO_TRIP_ID,
    title: 'Kyoto itinerary',
    subtitle: 'Temples, maple lanes, and slow mornings',
    days: seedItinerary,
  },
}

function blankDay(label, date) {
  return { label, date, events: [] }
}

function makeDayId(existingDays) {
  return `day-${Object.keys(existingDays).length + 1}-${Date.now()}`
}

function formatDate(offsetDays) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function TripProvider({ children }) {
  const [trips, setTrips] = useState(initialTrips)
  const [activeTripId, setActiveTripId] = useState(DEMO_TRIP_ID)
  const [activeDay, setActiveDay] = useState(Object.keys(seedItinerary)[0])

  const trip = trips[activeTripId]

  // Start a trip from a recommended destination (pre-filled title/subtitle,
  // one blank day ready to build on — recommendations are a starting point,
  // not the only path).
  const openDestinationTrip = (destination) => {
    if (destination.id === 'kyoto') {
      setActiveTripId(DEMO_TRIP_ID)
      setActiveDay(Object.keys(seedItinerary)[0])
      return DEMO_TRIP_ID
    }
    const id = `trip-${destination.id}-${Date.now()}`
    const dayId = 'day-1'
    setTrips((prev) => ({
      ...prev,
      [id]: {
        id,
        title: `${destination.title} itinerary`,
        subtitle: destination.tagline,
        days: { [dayId]: blankDay('Day 1', formatDate(0)) },
      },
    }))
    setActiveTripId(id)
    setActiveDay(dayId)
    return id
  }

  // Start completely from scratch — blank title, one empty day, no
  // recommended content at all.
  const createBlankTrip = () => {
    const id = `trip-blank-${Date.now()}`
    const dayId = 'day-1'
    setTrips((prev) => ({
      ...prev,
      [id]: {
        id,
        title: 'Untitled trip',
        subtitle: '',
        days: { [dayId]: blankDay('Day 1', formatDate(0)) },
      },
    }))
    setActiveTripId(id)
    setActiveDay(dayId)
    return id
  }

  const renameTrip = (title) => {
    setTrips((prev) => ({
      ...prev,
      [activeTripId]: { ...prev[activeTripId], title },
    }))
  }

  const addDay = () => {
    setTrips((prev) => {
      const days = prev[activeTripId].days
      const dayId = makeDayId(days)
      const nextLabel = `Day ${Object.keys(days).length + 1}`
      const nextDate = formatDate(Object.keys(days).length)
      const updated = { ...days, [dayId]: blankDay(nextLabel, nextDate) }
      setActiveDay(dayId)
      return { ...prev, [activeTripId]: { ...prev[activeTripId], days: updated } }
    })
  }

  const addEvent = (dayId, event) => {
    setTrips((prev) => {
      const t = prev[activeTripId]
      return {
        ...prev,
        [activeTripId]: {
          ...t,
          days: {
            ...t.days,
            [dayId]: {
              ...t.days[dayId],
              events: [...t.days[dayId].events, event].sort((a, b) => a.time.localeCompare(b.time)),
            },
          },
        },
      }
    })
  }

  const updateEvent = (dayId, eventId, patch) => {
    setTrips((prev) => {
      const t = prev[activeTripId]
      return {
        ...prev,
        [activeTripId]: {
          ...t,
          days: {
            ...t.days,
            [dayId]: {
              ...t.days[dayId],
              events: t.days[dayId].events.map((e) => (e.id === eventId ? { ...e, ...patch } : e)),
            },
          },
        },
      }
    })
  }

  const removeEvent = (dayId, eventId) => {
    setTrips((prev) => {
      const t = prev[activeTripId]
      return {
        ...prev,
        [activeTripId]: {
          ...t,
          days: {
            ...t.days,
            [dayId]: {
              ...t.days[dayId],
              events: t.days[dayId].events.filter((e) => e.id !== eventId),
            },
          },
        },
      }
    })
  }

  const updateNote = (dayId, eventId, note) => updateEvent(dayId, eventId, { note })
  const updateLocation = (dayId, eventId, location) => updateEvent(dayId, eventId, { location })

  return (
    <TripContext.Provider
      value={{
        trip,
        trips,
        activeTripId,
        activeDay,
        setActiveDay,
        openDestinationTrip,
        createBlankTrip,
        renameTrip,
        addDay,
        addEvent,
        updateEvent,
        removeEvent,
        updateNote,
        updateLocation,
      }}
    >
      {children}
    </TripContext.Provider>
  )
}

export function useTrip() {
  const ctx = useContext(TripContext)
  if (!ctx) throw new Error('useTrip must be used within TripProvider')
  return ctx
}
