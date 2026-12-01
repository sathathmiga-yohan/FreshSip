import { useRef, useState } from 'react'
import { categories, flavours } from '../data/flavours.js'
import { GuestContext } from './guestContext.js'

const key = 'freshsip-guest-v1'
const defaults = { favourites: [], profile: { name: '', category: '', started: false } }

function readGuest() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (!saved) return defaults
    return {
      favourites: flavours.filter(({ id }) => Array.isArray(saved.favourites) && saved.favourites.includes(id)).map(({ id }) => id),
      profile: {
        name: typeof saved.profile?.name === 'string' ? saved.profile.name.slice(0, 60) : '',
        category: categories.includes(saved.profile?.category) ? saved.profile.category : '',
        started: saved.profile?.started === true,
      },
    }
  } catch {
    return defaults
  }
}

export default function GuestProvider({ children }) {
  const [guest, setGuest] = useState(readGuest)
  const [canPersist, setCanPersist] = useState(true)

  const currentGuest = useRef(guest)

  function update(transform) {
    const next = transform(currentGuest.current)
    currentGuest.current = next
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setCanPersist(true)
    } catch {
      setCanPersist(false)
    }
    setGuest(next)
  }

  function toggleFavourite(id) {
    update((current) => ({
      ...current,
      favourites: current.favourites.includes(id)
        ? current.favourites.filter((item) => item !== id)
        : [...current.favourites, id],
    }))
  }

  function saveProfile(profile) {
    update((current) => ({ ...current, profile: { ...current.profile, ...profile, started: true } }))
  }

  return (
    <GuestContext.Provider value={{ ...guest, toggleFavourite, saveProfile, canPersist }}>
      {children}
    </GuestContext.Provider>
  )
}
