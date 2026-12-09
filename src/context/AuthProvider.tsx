import { useEffect, useState, type ReactNode } from 'react'
import type { Credenciales, Usuario } from '../interfaces'
import {
  EVENTO_SESION_EXPIRADA,
  login as loginService,
  logout as logoutService,
  verificarSesion,
} from '../services'
import { AuthContext } from './authContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [cargando, setCargando] = useState(true)
  const [sesionExpirada, setSesionExpirada] = useState(false)

  // Al abrir (o recargar) la app: si hay un token guardado, verificamos que siga válido.
  // Así la sesión persiste aunque se recargue la página.
  useEffect(() => {
    let cancelado = false
    verificarSesion().then((u) => {
      if (!cancelado) {
        setUsuario(u)
        setCargando(false)
      }
    })
    return () => {
      cancelado = true
    }
  }, [])

  // Si en medio del uso el servidor rechaza el token (venció), cerramos la sesión:
  // al quedar usuario en null, ProtectedRoute manda al login automáticamente.
  useEffect(() => {
    function alExpirar() {
      setUsuario(null)
      setSesionExpirada(true)
    }
    window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
  }, [])

  async function login(credenciales: Credenciales) {
    const u = await loginService(credenciales) // si falla, lanza el error y lo maneja el formulario
    setSesionExpirada(false)
    setUsuario(u)
  }

  async function logout() {
    await logoutService()
    setUsuario(null)
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, esAdmin: usuario?.rol === 'admin', sesionExpirada, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}
