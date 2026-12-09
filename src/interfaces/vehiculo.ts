export type TipoVehiculo = 'bus' | 'minibus' | 'microbus'
export type EstadoVehiculo = 'activo' | 'mantenimiento'

export interface Vehiculo {
  id: number
  placa: string
  marca: string
  modelo: string
  capacidad: number
  tipo: TipoVehiculo
  estado: EstadoVehiculo
}

// Datos del formulario: todo menos el id (lo genera la base de datos)
export type NuevoVehiculo = Omit<Vehiculo, 'id'>
