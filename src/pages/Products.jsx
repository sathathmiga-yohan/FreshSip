import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router'
import CatalogPage from '../components/catalog/CatalogPage.jsx'
import DrinkCard from '../components/catalog/DrinkCard.jsx'
import { categories, searchDrinks } from '../data/flavours.js'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const requestedCategory = params.get('category')
  const category = categories.includes(requestedCategory) ? requestedCategory : ''
  const drinks = searchDrinks(query, category)

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: key === 'q', preventScrollReset: true })
  }

  return (
    <CatalogPage title="Explore Drinks">
      <header className="catalog-header">
        <p className="catalog-kicker">The FreshSip collection</p>
        <h1>Explore Drinks</h1>
        <p>Six ways to enjoy orange, from a classic pour to a cool mint finish.</p>
      </header>
      <div className="catalog-tools">
        <label className="catalog-search">
          <Search size={19} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setFilter('q', event.target.value)} placeholder="Search drinks" aria-label="Search drinks" />
        </label>
        <div className="catalog-filters" role="group" aria-label="Filter by category">
          {['', ...categories].map((type) => (
            <button type="button" key={type} aria-pressed={category === type} onClick={() => setFilter('category', type)}>
              {type || 'All drinks'}
            </button>
          ))}
        </div>
      </div>
      <p className="catalog-count" role="status">{drinks.length} {drinks.length === 1 ? 'drink' : 'drinks'}</p>
      {drinks.length ? (
        <div className="catalog-grid">{drinks.map((drink) => <DrinkCard key={drink.id} drink={drink} />)}</div>
      ) : (
        <div className="catalog-empty">
          <h2>No drinks match your search</h2>
          <p>Try a different fruit, ingredient or category.</p>
          <button type="button" className="catalog-button catalog-button--outline" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Clear filters</button>
        </div>
      )}
    </CatalogPage>
  )
}
