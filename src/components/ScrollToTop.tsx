import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Reseta o scroll ao topo a cada mudança de rota.
// Links de âncora (#secao) na mesma página não são afetados,
// pois o pathname não muda nesses casos.
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default ScrollToTop