import type { Horario, HorarioDetalle, NuevoHorario } from '../interfaces'
import { crearServicio } from './crudService'

// El listado trae también el nombre de la ruta y la placa del vehículo
export const horariosService = crearServicio<Horario, NuevoHorario, HorarioDetalle>(
  'horarios',
  '*,rutas(nombre),vehiculos(placa)',
)
