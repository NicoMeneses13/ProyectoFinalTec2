import { createContext } from 'react'
import type { Credenciales, Usuario } from '../interfaces'

// Lo que comparte el contexto con toda la app
export interface AuthContextType {
  usuario: Usuario | null // null = no hay sesión
  cargando: boolean // true mientras se verifica la sesión al abrir la app
  esAdmin: boolean
  sesionExpirada: boolean // true si el JWT venció mientras se usaba la app
  login: (credenciales: Credenciales) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
