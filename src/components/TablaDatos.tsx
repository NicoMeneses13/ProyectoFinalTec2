import type { ReactNode } from 'react'
import './TablaDatos.css'

// Una columna = su título + cómo se dibuja el valor de cada fila
export interface Columna<T> {
  encabezado: string
  render: (fila: T) => ReactNode
}

interface TablaDatosProps<T extends { id: number }> {
  titulo: string // describe la tabla para lectores de pantalla
  columnas: Columna<T>[]
  datos: T[]
  acciones?: (fila: T) => ReactNode // si no se pasa, no hay columna de acciones (modo solo lectura)
  textoVacio: string
}

// Tabla genérica y reutilizable: sirve para vehículos, rutas y horarios
export function TablaDatos<T extends { id: number }>({
  titulo,
  columnas,
  datos,
  acciones,
  textoVacio,
}: TablaDatosProps<T>) {
  if (datos.length === 0) {
    return <p className="tabla-vacia">{textoVacio}</p>
  }

  return (
    <div className="tabla-responsive">
      <table className="tabla">
        <caption className="solo-lectores">{titulo}</caption>
        <thead>
          <tr>
            {columnas.map((c) => (
              <th key={c.encabezado} scope="col">
                {c.encabezado}
              </th>
            ))}
            {acciones && <th scope="col">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {datos.map((fila) => (
            <tr key={fila.id}>
              {columnas.map((c) => (
                // data-label se usa en el celular, donde cada fila se ve como una tarjeta
                <td key={c.encabezado} data-label={c.encabezado}>
                  {c.render(fila)}
                </td>
              ))}
              {acciones && (
                <td data-label="Acciones" className="tabla__acciones">
                  {acciones(fila)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
