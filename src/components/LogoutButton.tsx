import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

// Botón reutilizable para cerrar sesión (se usará en los menús)
export function LogoutButton() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function cerrarSesion() {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <button type="button" onClick={cerrarSesion}>
      Cerrar sesión
    </button>
  )
}
