import type { Credenciales, LoginRespuesta, Usuario } from '../interfaces'
import { api, authApi } from './api'
import { borrarToken, guardarToken, obtenerToken } from './tokenStorage'

// Lee el perfil (con el rol) de un usuario desde la tabla "perfiles"
async function obtenerPerfil(id: string): Promise<Usuario> {
  const { data } = await api.get<Usuario[]>('/perfiles', {
    params: { id: `eq.${id}`, select: '*' },
  })
  const perfil = data[0]
  if (!perfil) throw new Error('Tu usuario no tiene un perfil asignado.')
  return perfil
}

// POST: inicia sesión, guarda el JWT y devuelve el usuario con su rol
export async function login(credenciales: Credenciales): Promise<Usuario> {
  const { data } = await authApi.post<LoginRespuesta>('/token', credenciales, {
    params: { grant_type: 'password' },
  })
  guardarToken(data.access_token)
  try {
    return await obtenerPerfil(data.user.id)
  } catch (error) {
    borrarToken()
    throw error
  }
}

// GET: al cargar la app, revisa si el token guardado sigue siendo válido.
// Devuelve el usuario o null si no hay sesión / el token venció.
export async function verificarSesion(): Promise<Usuario | null> {
  if (!obtenerToken()) return null
  try {
    const { data } = await authApi.get<{ id: string }>('/user')
    return await obtenerPerfil(data.id)
  } catch {
    borrarToken()
    return null
  }
}

// POST: cierra la sesión (aunque falle la red, el token local se borra)
export async function logout(): Promise<void> {
  try {
    await authApi.post('/logout')
  } catch {
    // si falla la red igual cerramos la sesión local
  } finally {
    borrarToken()
  }
}
