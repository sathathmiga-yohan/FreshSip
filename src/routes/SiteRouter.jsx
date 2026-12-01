import { createBrowserRouter, replace, RouterProvider } from 'react-router'
import { flavours } from '../data/flavours.js'
import SiteLayout from './SiteLayout.jsx'

const router = createBrowserRouter([{
  Component: SiteLayout,
  HydrateFallback: () => <main className="catalog-page"><p role="status">Loading FreshSip…</p></main>,
  children: [
    { index: true, lazy: async () => ({ Component: (await import('../pages/Home.jsx')).default }) },
    { path: 'products', lazy: async () => ({ Component: (await import('../pages/Products.jsx')).default }) },
    { path: 'products/:slug', lazy: async () => ({ Component: (await import('../pages/ProductDetails.jsx')).default }) },
    { path: 'favourites', lazy: async () => ({ Component: (await import('../pages/Favourites.jsx')).default }) },
    { path: 'recipes', loader: () => replace('/products') },
    {
      path: 'recipes/:slug',
      loader: ({ params }) => flavours.some(({ id }) => id === params.slug)
        ? replace(`/products/${params.slug}#recipe`)
        : null,
      lazy: async () => ({ Component: (await import('../pages/NotFound.jsx')).default }),
    },
    { path: 'profile', lazy: async () => ({ Component: (await import('../pages/Profile.jsx')).default }) },
    { path: '*', lazy: async () => ({ Component: (await import('../pages/NotFound.jsx')).default }) },
  ],
}])

export default function SiteRouter() {
  return <RouterProvider router={router} />
}
