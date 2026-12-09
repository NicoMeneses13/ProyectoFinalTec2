import { Navigate, Outlet } from 'react-router-dom'
import type { Rol } from '../interfaces'
import { useAuth } from '../hooks/useAuth'

// Protege un grupo de rutas. 3 comprobaciones, en este orden:
//   1. ¿Se está verificando la sesión?  -> esperar
//   2. ¿No hay sesión?                  -> al login
//   3. ¿El rol no está permitido?       -> a "acceso denegado"
export function ProtectedRoute({ roles }: { roles: Rol[] }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return <p role="status">Verificando sesión...</p>
  }
  if (!usuario) {
    return <Navigate to="/login" replace />
  }
  if (!roles.includes(usuario.rol)) {
    return <Navigate to="/acceso-denegado" replace />
  }
  return <Outlet />
}
