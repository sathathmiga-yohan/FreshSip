import { useRef, useState } from 'react'
import { Heart, Leaf, Menu, Search, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link, useLocation, useNavigate } from 'react-router'
import { searchDrinks } from '../../data/flavours.js'
import './Navbar.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/#about-us' },
  { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const dialog = useRef(null)
  const searchInput = useRef(null)
  const menuToggle = useRef(null)
  const reducedMotion = useReducedMotion()
  const location = useLocation()
  const navigate = useNavigate()
  const results = searchDrinks(query)

  function openSearch() {
    setMenuOpen(false)
    setQuery('')
    dialog.current.showModal()
    searchInput.current.focus()
  }

  function submitSearch(event) {
    event.preventDefault()
    dialog.current.close()
    const term = query.trim()
    navigate(term ? `/products?${new URLSearchParams({ q: term })}` : '/products')
  }

  function currentPage(to) {
    if (to === '/') return location.pathname === '/' && !location.hash
    if (to.includes('#')) return location.pathname === '/' && `/${location.hash}` === to
    return location.pathname === to || location.pathname.startsWith(`${to}/`)
  }

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuToggle.current.focus()
        }
      }}>
        <Link className="navbar__brand" to="/" aria-label="FreshSip home" onClick={() => setMenuOpen(false)}>
          <span className="navbar__brand-leaves" aria-hidden="true">
            <Leaf size={20} fill="currentColor" />
            <Leaf size={24} fill="currentColor" />
          </span>
          Fresh<span className="navbar__brand-accent">Sip</span>
        </Link>
        <div id="primary-links" className="navbar__links" data-open={menuOpen}>
          {links.map(({ label, to }) => (
            <Link key={to} to={to} aria-current={currentPage(to) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>
          ))}
        </div>
        <div className="navbar__actions">
          <button type="button" aria-label="Search" onClick={openSearch}><Search size={22} aria-hidden="true" /></button>
          <Link to="/favourites" aria-label="Saved Drinks" aria-current={location.pathname === '/favourites' ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
            <Heart size={22} aria-hidden="true" />
          </Link>
          <motion.button
            ref={menuToggle}
            className="navbar__toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-links"
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </motion.button>
        </div>
      </nav>
      <dialog ref={dialog} className="freshsip-dialog navbar__search-dialog" aria-labelledby="navbar-dialog-title">
        <form method="dialog">
          <button className="freshsip-dialog__close" aria-label="Close"><X size={20} aria-hidden="true" /></button>
        </form>
        <h2 id="navbar-dialog-title">Search Drinks</h2>
        <form onSubmit={submitSearch}>
          <label className="navbar__search-label">
            Search by name or ingredient
            <input ref={searchInput} type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <button type="submit" className="catalog-text-link">View results in Products</button>
        </form>
        {results.length ? (
          <ul>{results.map(({ id, name }) => (
            <li key={id}><Link to={`/products/${id}`} onClick={() => dialog.current.close()}>{name}</Link></li>
          ))}</ul>
        ) : <p role="status">No matching drinks.</p>}
      </dialog>
    </header>
  )
}
