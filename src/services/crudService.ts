import { api } from './api'

// Las 4 operaciones REST que tiene cada servicio
export interface ServicioCrud<Fila, Nuevo, Lista = Fila> {
  listar(): Promise<Lista[]>
  crear(nuevo: Nuevo): Promise<Fila>
  actualizar(id: number, datos: Nuevo): Promise<Fila>
  eliminar(id: number): Promise<void>
}

// Fábrica de servicios CRUD: crea las 4 operaciones REST para cualquier tabla.
//   Fila   = cómo es una fila completa (con id)
//   Nuevo  = los datos del formulario (sin id)
//   Lista  = lo que devuelve el listado (puede incluir datos de otras tablas)
export function crearServicio<Fila extends { id: number }, Nuevo, Lista = Fila>(
  tabla: string,
  select = '*',
): ServicioCrud<Fila, Nuevo, Lista> {
  const ruta = `/${tabla}`
  // Le pide a la API que devuelva la fila afectada
  const devolverFila = { Prefer: 'return=representation' }

  return {
    // GET: lista todos los registros
    async listar(): Promise<Lista[]> {
      const { data } = await api.get<Lista[]>(ruta, { params: { select, order: 'id.asc' } })
      return data
    },

    // POST: crea un registro
    async crear(nuevo: Nuevo): Promise<Fila> {
      const { data } = await api.post<Fila[]>(ruta, nuevo, { headers: devolverFila })
      return data[0]
    },

    // PUT: reemplaza un registro completo (el id va en la URL y en el cuerpo)
    async actualizar(id: number, datos: Nuevo): Promise<Fila> {
      const { data } = await api.put<Fila[]>(
        ruta,
        { id, ...datos },
        { params: { id: `eq.${id}` }, headers: devolverFila },
      )
      return data[0]
    },

    // DELETE: borra un registro
    async eliminar(id: number): Promise<void> {
      const { data } = await api.delete<Fila[]>(ruta, {
        params: { id: `eq.${id}` },
        headers: devolverFila,
      })
      // Si la base no borró nada (sin permiso o no existe), avisamos
      if (data.length === 0) {
        throw new Error('No se pudo eliminar: no tienes permiso o el registro ya no existe.')
      }
    },
  }
}
