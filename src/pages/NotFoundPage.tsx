import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <div className="pagina-centrada">
      {/* noindex: Google no debe indexar páginas de error */}
      <Seo titulo="Página no encontrada" descripcion="La página que buscas no existe." noindex />
      <h1>Error 404</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primario">
        Volver al inicio
      </Link>
    </div>
  )
}
