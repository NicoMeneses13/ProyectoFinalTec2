import type { NuevaRuta, Ruta } from '../interfaces'
import { crearServicio } from './crudService'

export const rutasService = crearServicio<Ruta, NuevaRuta>('rutas')
