import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { drinkPhoto } from '../../data/flavours.js'
import FavouriteButton from './FavouriteButton.jsx'

export default function DrinkCard({ drink }) {
  const details = `/products/${drink.id}`

  return (
    <article className="catalog-card">
      <div className="catalog-card__media">
        <Link to={details} aria-label={`Explore ${drink.name}`}>
          <img src={drinkPhoto(drink.id)} width="1000" height="1250" alt="" loading="lazy" decoding="async" />
        </Link>
        <FavouriteButton drink={drink} />
      </div>
      <div className="catalog-card__copy">
        <p className="catalog-kicker">{drink.category}</p>
        <h2>{drink.name}</h2>
        <p>{drink.description}</p>
        <Link className="catalog-text-link" to={details} aria-label={`View details for ${drink.name}`}>
          View Details <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
