// Convierte minutos en texto: 210 -> "3 h 30 min"
export function formatearDuracion(minutos: number): string {
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  if (horas === 0) return `${resto} min`
  if (resto === 0) return `${horas} h`
  return `${horas} h ${resto} min`
}

// Postgres devuelve "07:00:00"; mostramos "07:00"
export function formatearHora(hora: string): string {
  return hora.slice(0, 5)
}
