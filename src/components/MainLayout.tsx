import { Link, NavLink, Outlet } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { NOMBRE_EMPRESA } from '../config/empresa'
import { useAuth } from '../hooks/useAuth'
import { LogoutButton } from './LogoutButton'
import './Header.css'
import './MainLayout.css'

// Estructura de las páginas privadas: barra superior + menú + contenido.
// Usa los mismos colores y clases que el Header de la landing.
export function MainLayout() {
  const { usuario, esAdmin } = useAuth()
  // El menú cambia según el rol: el admin va a /admin/..., el invitado a /consulta/...
  const base = esAdmin ? '/admin' : '/consulta'

  const enlaces = [
    { a: `${base}/vehiculos`, texto: 'Vehículos' },
    { a: `${base}/rutas`, texto: 'Rutas' },
    { a: `${base}/horarios`, texto: 'Horarios' },
  ]

  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>
      <header className="header">
        <div className="contenedor header__barra">
          <Link to="/" className="header__logo">
            <img src={logo} alt="Logo de TransAndina" width="40" height="40" />
            <span aria-hidden="true">{NOMBRE_EMPRESA}</span>
          </Link>
          <div className="header__sesion panel__usuario">
            <span className="panel__correo">{usuario?.email}</span>
            <span className="panel__rol">{esAdmin ? 'Administrador' : 'Invitado'}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <nav className="panel__menu" aria-label="Secciones del panel">
        <ul className="contenedor">
          {enlaces.map((e) => (
            <li key={e.a}>
              <NavLink to={e.a} className={({ isActive }) => (isActive ? 'activo' : undefined)}>
                {e.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main id="contenido" className="contenedor panel__contenido">
        <Outlet />
      </main>
    </>
  )
}
