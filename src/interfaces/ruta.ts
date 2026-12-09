export interface Ruta {
  id: number
  nombre: string
  origen: string
  destino: string
  duracion_min: number
  distancia_km: number
  descripcion: string | null
}

export type NuevaRuta = Omit<Ruta, 'id'>
