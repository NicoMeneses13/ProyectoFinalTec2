import { Link } from 'react-router-dom'
import { LEMA_EMPRESA, NOMBRE_EMPRESA } from '../config/empresa'
import './Footer.css'

const ANIO = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__contenido">
        <div>
          <p className="footer__nombre">{NOMBRE_EMPRESA}</p>
          <p>{LEMA_EMPRESA}</p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <ul>
            <li>
              <Link to="/#servicios">Servicios</Link>
            </li>
            <li>
              <Link to="/#rutas">Rutas</Link>
            </li>
            <li>
              <Link to="/#contacto">Contacto</Link>
            </li>
            <li>
              <Link to="/login">Iniciar sesión</Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="footer__derechos">
        © {ANIO} {NOMBRE_EMPRESA}. Proyecto académico - Tecnologías Web II.
      </p>
    </footer>
  )
}
