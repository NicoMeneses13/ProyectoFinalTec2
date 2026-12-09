// Los dos roles que pide el enunciado
export type Rol = 'admin' | 'invitado'

// Usuario con su rol (viene de la tabla "perfiles")
export interface Usuario {
  id: string
  email: string
  nombre: string
  rol: Rol
}

export interface Credenciales {
  email: string
  password: string
}

// Lo que responde Supabase Auth al iniciar sesión
export interface LoginRespuesta {
  access_token: string // el JWT
  user: { id: string; email: string }
}
