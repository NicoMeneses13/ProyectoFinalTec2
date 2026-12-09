import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

// Estructura de las páginas públicas: Header + contenido + Footer.
// Las páginas hijas se dibujan donde está <Outlet />.
export function PublicLayout() {
  const { pathname, hash } = useLocation()

  // Al cambiar de página vamos arriba; si el enlace trae #seccion, bajamos a ella
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
