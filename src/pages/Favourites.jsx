import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import CatalogPage from '../components/catalog/CatalogPage.jsx'
import DrinkCard from '../components/catalog/DrinkCard.jsx'
import { flavours } from '../data/flavours.js'
import { useGuest } from '../state/guestContext.js'

export default function Favourites() {
  const { favourites, profile, canPersist } = useGuest()
  const drinks = flavours.filter(({ id }) => favourites.includes(id))

  return (
    <CatalogPage title="Saved Drinks">
      <header className="catalog-header">
        <p className="catalog-kicker">Your collection</p>
        <h1>Saved Drinks</h1>
        <p>{profile.name ? `Your favourites, ${profile.name}.` : 'Keep the drinks you want to come back to in one place.'}</p>
        <Link to="/profile" className="catalog-text-link">Guest profile</Link>
      </header>
      {!canPersist && <p role="status" className="catalog-count">Browser storage is unavailable. Changes last for this visit.</p>}
      {drinks.length ? (
        <div className="catalog-grid">{drinks.map((drink) => <DrinkCard key={drink.id} drink={drink} />)}</div>
      ) : (
        <div className="catalog-empty">
          <Heart size={27} aria-hidden="true" />
          <h2>No saved drinks yet</h2>
          <p>Tap the heart on any drink to save it here.</p>
          <Link to="/products" className="catalog-button">Explore Drinks</Link>
        </div>
      )}
    </CatalogPage>
  )
}
