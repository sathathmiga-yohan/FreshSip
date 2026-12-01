import { Link } from 'react-router'
import CatalogPage from '../components/catalog/CatalogPage.jsx'

export default function NotFound() {
  return (
    <CatalogPage title="Page Not Found">
      <div className="catalog-empty catalog-empty--404">
        <p className="catalog-kicker">FreshSip · 404</p>
        <h1>This page is out of juice.</h1>
        <p>Head back home or find a fresh drink to explore.</p>
        <div className="catalog-profile__actions">
          <Link className="catalog-button" to="/">Back to Home</Link>
          <Link className="catalog-button catalog-button--outline" to="/products">Explore Drinks</Link>
        </div>
      </div>
    </CatalogPage>
  )
}
