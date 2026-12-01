import { useRef } from 'react'
import { ArrowLeft, ChevronDown, Clock, GlassWater } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router'
import { useScrollReveal } from '../components/animations/useScrollReveal.js'
import CatalogPage from '../components/catalog/CatalogPage.jsx'
import FavouriteButton from '../components/catalog/FavouriteButton.jsx'
import { drinkPhoto, flavours } from '../data/flavours.js'
import { recipes } from '../data/recipes.js'
import NotFound from './NotFound.jsx'

function ProductStory({ drink }) {
  const section = useRef(null)
  const { hash } = useLocation()
  const recipe = recipes.find(({ id }) => id === drink.id)
  const recipeLinked = hash === '#recipe'
  useScrollReveal(section)
  const related = flavours
    .filter(({ id }) => id !== drink.id)
    .sort((a, b) => Number(b.category === drink.category) - Number(a.category === drink.category))
    .slice(0, 3)

  return (
    <CatalogPage title={drink.name}>
      <Link className="catalog-text-link catalog-back" to="/products"><ArrowLeft size={17} aria-hidden="true" /> Back to Products</Link>
      <section className="catalog-detail" ref={section} aria-labelledby="drink-title">
        <figure className="catalog-detail__photo" data-reveal>
          <img src={drinkPhoto(drink.id)} alt={`A glass of ${drink.name} with its fruit garnish`} width="1000" height="1250" />
        </figure>
        <div className="catalog-detail__copy">
          <p className="catalog-kicker">{drink.category}</p>
          <h1 id="drink-title">{drink.name}</h1>
          <p className="catalog-lede">{drink.description}</p>
          <FavouriteButton drink={drink} showLabel />
          <section className="catalog-detail__notes">
            <h2>How to serve</h2>
            <p>{drink.serving}</p>
          </section>
          {recipe && (
            <details className="catalog-recipe" id="recipe" key={recipeLinked ? 'linked' : 'inline'} open={recipeLinked}>
              <summary>
                Make it at home <ChevronDown size={19} aria-hidden="true" />
              </summary>
              <div className="catalog-recipe__body">
                <ul className="catalog-recipe-meta">
                  <li><Clock size={18} aria-hidden="true" /> About {recipe.minutes} minutes</li>
                  <li><GlassWater size={18} aria-hidden="true" /> Serves {recipe.servings}</li>
                </ul>
                <section>
                  <h2>Ingredients</h2>
                  <ul className="catalog-list">{recipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
                </section>
                <section>
                  <h2>Preparation</h2>
                  <ol className="catalog-list">{recipe.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                </section>
              </div>
            </details>
          )}
        </div>
      </section>
      <section className="catalog-related" aria-labelledby="related-title">
        <h2 id="related-title">Related drinks</h2>
        <div className="catalog-related__grid">
          {related.map((item) => (
            <Link to={`/products/${item.id}`} key={item.id}>
              <img src={drinkPhoto(item.id)} alt="" width="1000" height="1250" loading="lazy" />
              <span>{item.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </CatalogPage>
  )
}

export default function ProductDetails() {
  const { slug } = useParams()
  const drink = flavours.find(({ id }) => id === slug)
  return drink ? <ProductStory key={slug} drink={drink} /> : <NotFound />
}
