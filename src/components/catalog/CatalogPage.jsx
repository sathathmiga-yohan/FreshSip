import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export default function CatalogPage({ title, children }) {
  const reduced = useReducedMotion()
  useEffect(() => { document.title = `${title} | FreshSip` }, [title])

  return (
    <motion.div
      className="catalog-page"
      initial={reduced ? false : { opacity: 0, y: 7 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.26, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
