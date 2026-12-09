import axios, { isAxiosError, type InternalAxiosRequestConfig } from 'axios'
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './config'
import { borrarToken, obtenerToken } from './tokenStorage'

// Evento que se lanza cuando el servidor dice que el JWT ya no es válido
export const EVENTO_SESION_EXPIRADA = 'sesion-expirada'

// Interceptor: si hay sesión, agrega "Authorization: Bearer <token>" a cada petición
function agregarToken(config: InternalAxiosRequestConfig) {
  const token = obtenerToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}

// API de DATOS (vehículos, rutas, horarios, perfiles)
export const api = axios.create({
  baseURL: `${SUPABASE_URL}/rest/v1`,
  headers: { apikey: SUPABASE_ANON_KEY },
})
api.interceptors.request.use(agregarToken)

// Interceptor de respuesta: si el servidor responde 401 teniendo un token guardado,
// el JWT venció. Borramos el token y avisamos a la app para que cierre la sesión.
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (isAxiosError(error) && error.response?.status === 401 && obtenerToken()) {
      borrarToken()
      window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA))
    }
    return Promise.reject(error)
  },
)

// API de USUARIOS (login, verificar sesión, logout)
export const authApi = axios.create({
  baseURL: `${SUPABASE_URL}/auth/v1`,
  headers: { apikey: SUPABASE_ANON_KEY },
})
authApi.interceptors.request.use(agregarToken)
