import { Leaf } from 'lucide-react'
import { Link } from 'react-router'
import './Footer.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/#about-us' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Guest Profile', to: '/profile' },
]

export default function Footer() {
  return (
    <footer className="fresh-footer">
      <div className="fresh-footer__inner">
        <div className="fresh-footer__brand">
          <Link className="fresh-footer__wordmark" to="/" aria-label="FreshSip home">
            Fresh<span>Sip</span><Leaf size={17} aria-hidden="true" />
          </Link>
          <p>Fruit juices for the everyday moments worth savouring.</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul>
            {links.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ul>
        </nav>
        <p className="fresh-footer__copyright">© {new Date().getFullYear()} FreshSip. All rights reserved.</p>
      </div>
    </footer>
  )
}
