import { useState } from 'react'
import { Link } from 'react-router'
import CatalogPage from '../components/catalog/CatalogPage.jsx'
import { categories } from '../data/flavours.js'
import { useGuest } from '../state/guestContext.js'

export default function Profile() {
  const { profile, favourites, saveProfile, canPersist } = useGuest()
  const [updated, setUpdated] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    saveProfile({ name: fields.get('name').trim(), category: fields.get('category') })
    setUpdated(true)
  }

  return (
    <CatalogPage title="Guest Profile">
      <header className="catalog-header">
        <p className="catalog-kicker">Your FreshSip visit</p>
        <h1>Guest Profile</h1>
        <p>This demo profile and your preferences stay in this browser. You can browse without registering.</p>
      </header>
      <div className="catalog-profile">
        <form className="catalog-profile__form" onSubmit={handleSubmit} onInput={() => setUpdated(false)}>
          <h2>{profile.started ? 'Your preferences' : 'Make it yours'}</h2>
          <label htmlFor="guest-name">Display name <span>(optional)</span></label>
          <input id="guest-name" name="name" autoComplete="nickname" maxLength={60} defaultValue={profile.name} />
          <label htmlFor="guest-category">Preferred drink style</label>
          <select id="guest-category" name="category" defaultValue={profile.category}>
            <option value="">No preference</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <div className="catalog-profile__actions">
            <button className="catalog-button" type="submit">Save Preferences</button>
            {!profile.started && (
              <button className="catalog-button catalog-button--outline" type="button" onClick={() => { saveProfile({}); setUpdated(true) }}>
                Continue as Guest
              </button>
            )}
          </div>
          <p className="catalog-profile__status" role="status">
            {updated && (canPersist ? 'Guest preferences saved on this browser.' : 'Browser storage is unavailable. Changes last for this visit.')}
          </p>
        </form>
        <aside className="catalog-profile__links" aria-label="Your collection">
          <p className="catalog-kicker">Saved drinks</p>
          <h2>{favourites.length} {favourites.length === 1 ? 'favourite' : 'favourites'}</h2>
          <Link className="catalog-text-link" to="/favourites">View Saved Drinks</Link>
          <Link className="catalog-text-link" to={profile.category ? `/products?category=${encodeURIComponent(profile.category)}` : '/products'}>
            {profile.category ? `Browse ${profile.category.toLowerCase()} drinks` : 'Explore Drinks'}
          </Link>
        </aside>
      </div>
    </CatalogPage>
  )
}
