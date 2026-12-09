import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function AccesoDenegadoPage() {
  return (
    <div className="pagina-centrada">
      <Seo
        titulo="Acceso denegado"
        descripcion="No tienes permiso para ver esta página."
        noindex
      />
      <h1>Acceso denegado</h1>
      <p>Tu rol no tiene permiso para ver esta página.</p>
      <Link to="/" className="btn btn-primario">
        Volver al inicio
      </Link>
    </div>
  )
}
