import { isAxiosError } from 'axios'

// Convierte cualquier error en un texto en español para mostrar al usuario
export function mensajeError(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) {
      return 'No se pudo conectar con el servidor. Revisa tu conexión a internet.'
    }
    const { status, data } = error.response

    // Login con datos incorrectos (Supabase Auth)
    if (data?.error_code === 'invalid_credentials') {
      return 'Correo o contraseña incorrectos.'
    }
    // Errores de base de datos (PostgREST)
    if (data?.code === '23505') {
      return 'Ya existe un registro con ese valor (por ejemplo, la placa repetida).'
    }
    if (data?.code === '23514' || data?.code === '23502') {
      return 'Hay datos que no cumplen las reglas de la base de datos.'
    }
    if (status === 401) return 'Tu sesión expiró. Inicia sesión nuevamente.'
    if (status === 403) return 'No tienes permiso para realizar esta acción.'
    if (status >= 500) return 'El servidor tuvo un problema. Intenta de nuevo más tarde.'
    // Error no previsto: el detalle técnico va a la consola (F12), no a la pantalla
    console.error('Error de la API:', status, data)
    return 'No se pudo completar la operación.'
  }
  if (error instanceof Error) return error.message
  return 'Ocurrió un error inesperado.'
}
