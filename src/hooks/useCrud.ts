import { useEffect, useState } from 'react'
import { mensajeError, type ServicioCrud } from '../services'

// Hook que maneja la lista de una entidad: carga (GET) y las operaciones
// crear (POST), actualizar (PUT) y eliminar (DELETE). Lo usan las 3 páginas.
export function useCrud<Fila, Nuevo, Lista extends { id: number }>(
  servicio: ServicioCrud<Fila, Nuevo, Lista>,
) {
  const [items, setItems] = useState<Lista[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0) // al subir este número, se vuelve a pedir la lista

  // Al montar la página (y al reintentar) pedimos la lista con GET
  useEffect(() => {
    let cancelado = false
    servicio
      .listar()
      .then((datos) => {
        if (cancelado) return
        setItems(datos)
        setError('')
      })
      .catch((e) => {
        if (!cancelado) setError(mensajeError(e))
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })
    return () => {
      cancelado = true
    }
  }, [servicio, intento])

  function reintentar() {
    setCargando(true)
    setIntento((n) => n + 1)
  }

  // Después de cada cambio volvemos a pedir la lista para mostrar lo que hay en la base
  async function crear(datos: Nuevo) {
    await servicio.crear(datos)
    setItems(await servicio.listar())
  }

  async function actualizar(id: number, datos: Nuevo) {
    await servicio.actualizar(id, datos)
    setItems(await servicio.listar())
  }

  async function eliminar(id: number) {
    await servicio.eliminar(id)
    setItems(await servicio.listar())
  }

  return { items, cargando, error, reintentar, crear, actualizar, eliminar }
}
