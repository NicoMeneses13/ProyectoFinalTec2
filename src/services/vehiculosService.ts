import type { NuevoVehiculo, Vehiculo } from '../interfaces'
import { crearServicio } from './crudService'

export const vehiculosService = crearServicio<Vehiculo, NuevoVehiculo>('vehiculos')
