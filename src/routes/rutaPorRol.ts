import type { Rol } from '../interfaces'

// A qué página va cada rol después de iniciar sesión
export function rutaPorRol(rol: Rol): string {
  return rol === 'admin' ? '/admin' : '/consulta'
}
