// Fila tal cual está en la tabla "horarios"
// Nota: Postgres devuelve las horas como "07:00:00"
export interface Horario {
  id: number
  ruta_id: number
  vehiculo_id: number
  hora_salida: string
  hora_llegada: string
  dias: string
}

export type NuevoHorario = Omit<Horario, 'id'>

// Lo que devuelve el listado: el horario + nombre de la ruta y placa del vehículo
export interface HorarioDetalle extends Horario {
  rutas: { nombre: string } | null
  vehiculos: { placa: string } | null
}
