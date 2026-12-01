import { Heart } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useGuest } from '../../state/guestContext.js'

export default function FavouriteButton({ drink, showLabel = false }) {
  const { favourites, toggleFavourite } = useGuest()
  const reduced = useReducedMotion()
  const saved = favourites.includes(drink.id)

  return (
    <motion.button
      type="button"
      className={showLabel ? 'catalog-button catalog-button--outline' : 'catalog-heart'}
      aria-label={`Favourite ${drink.name}`}
      aria-pressed={saved}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      onClick={() => toggleFavourite(drink.id)}
    >
      <Heart size={19} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {showLabel && <span>{saved ? 'Saved to Favourites' : 'Add to Favourites'}</span>}
    </motion.button>
  )
}
