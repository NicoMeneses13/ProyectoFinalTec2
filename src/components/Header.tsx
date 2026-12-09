import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { NOMBRE_EMPRESA } from '../config/empresa'
import { useAuth } from '../hooks/useAuth'
import { rutaPorRol } from '../routes/rutaPorRol'
import { LogoutButton } from './LogoutButton'
import './Header.css'

export function Header() {
  const { usuario } = useAuth()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="header">
      <div className="contenedor header__barra">
        <Link to="/" className="header__logo" onClick={cerrarMenu}>
          <img src={logo} alt="Logo de TransAndina" width="40" height="40" />
          <span aria-hidden="true">{NOMBRE_EMPRESA}</span>
        </Link>

        {/* Botón hamburguesa: solo se ve en pantallas pequeñas */}
        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? 'Cerrar menú' : 'Menú'}
        </button>

        <nav
          id="menu-principal"
          className={`header__nav${menuAbierto ? ' header__nav--abierto' : ''}`}
          aria-label="Principal"
        >
          <ul>
            <li>
              <Link to="/" onClick={cerrarMenu}>
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/#servicios" onClick={cerrarMenu}>
                Servicios
              </Link>
            </li>
            <li>
              <Link to="/#rutas" onClick={cerrarMenu}>
                Rutas
              </Link>
            </li>
            <li>
              <Link to="/#nosotros" onClick={cerrarMenu}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/#contacto" onClick={cerrarMenu}>
                Contacto
              </Link>
            </li>
          </ul>

          {/* El menú cambia según haya sesión o no */}
          <div className="header__sesion">
            {usuario ? (
              <>
                <Link to={rutaPorRol(usuario.rol)} className="btn btn-acento" onClick={cerrarMenu}>
                  Mi panel
                </Link>
                <LogoutButton />
              </>
            ) : (
              <Link to="/login" className="btn btn-acento" onClick={cerrarMenu}>
                Iniciar sesión
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
