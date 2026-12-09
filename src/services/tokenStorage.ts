// Guarda el JWT en localStorage para que la sesión sobreviva a recargar la página.
// Se envuelve en try/catch porque el navegador puede bloquear el storage.
const CLAVE = 'token'

export function obtenerToken(): string | null {
  try {
    return localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

export function guardarToken(token: string): void {
  try {
    localStorage.setItem(CLAVE, token)
  } catch {
    // sin storage disponible: la sesión durará solo hasta recargar
  }
}

export function borrarToken(): void {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // nada que borrar
  }
}
