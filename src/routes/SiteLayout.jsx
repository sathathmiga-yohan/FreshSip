import { useLayoutEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import GuestProvider from '../state/GuestProvider.jsx'
import '../styles/homeSections.css'
import '../styles/catalog.css'

export default function SiteLayout() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const target = hash ? document.getElementById(hash.slice(1)) : document.querySelector('main h1')
    if (!target) return
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <GuestProvider>
      <a className="site-skip" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </GuestProvider>
  )
}
