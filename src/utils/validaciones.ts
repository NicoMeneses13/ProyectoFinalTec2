// Funciones de validación reutilizables. Cada una devuelve el mensaje de error
// (texto) o undefined si el valor es correcto.

export type Errores<K extends string> = Partial<Record<K, string>>

export function hayErrores(errores: object): boolean {
  return Object.values(errores).some(Boolean)
}

export function textoMinimo(valor: string, min: number, max = 200): string | undefined {
  const texto = valor.trim()
  if (texto === '') return 'Campo obligatorio.'
  if (texto.length < min) return `Debe tener al menos ${min} caracteres.`
  if (texto.length > max) return `Debe tener como máximo ${max} caracteres.`
  return undefined
}

export function enteroEnRango(valor: string, min: number, max: number): string | undefined {
  if (valor.trim() === '') return 'Campo obligatorio.'
  const numero = Number(valor)
  if (!Number.isInteger(numero)) return 'Debe ser un número entero.'
  if (numero < min || numero > max) return `Debe estar entre ${min} y ${max}.`
  return undefined
}

export function decimalEnRango(valor: string, min: number, max: number): string | undefined {
  if (valor.trim() === '') return 'Campo obligatorio.'
  const numero = Number(valor)
  if (!Number.isFinite(numero)) return 'Debe ser un número.'
  if (numero < min || numero > max) return `Debe estar entre ${min} y ${max}.`
  return undefined
}

export function horaValida(valor: string): string | undefined {
  if (valor.trim() === '') return 'Campo obligatorio.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(valor)) return 'Usa el formato HH:MM, por ejemplo 07:30.'
  return undefined
}

export function seleccionObligatoria(valor: string, mensaje: string): string | undefined {
  return valor === '' ? mensaje : undefined
}
