import { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext(null)

const STORAGE_KEY = 'wayfare-user'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => loadStoredUser())

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }, [user])

  // Called from Auth on login/signup — captures exactly what the person typed.
  const signIn = ({ name, email }) => {
    const cleanEmail = email.trim()
    const displayName =
      name?.trim() ||
      // Returning users who only enter an email: derive a readable name
      // from it (e.g. "jordan.miles@x.com" -> "Jordan Miles") rather than
      // showing a placeholder.
      cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    const next = { name: displayName, email: cleanEmail }
    setUser(next)
    return next
  }

  const updateProfile = (patch) => setUser((u) => ({ ...u, ...patch }))

  const signOut = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <UserContext.Provider value={{ user, signIn, updateProfile, signOut }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}
