import { GestionCrud } from '../components/GestionCrud'
import { Seo } from '../components/Seo'
import { RutaForm } from '../components/forms/RutaForm'
import type { Columna } from '../components/TablaDatos'
import type { NuevaRuta, Ruta } from '../interfaces'
import { rutasService } from '../services'
import { formatearDuracion } from '../utils/formato'

const columnas: Columna<Ruta>[] = [
  { encabezado: 'Nombre', render: (r) => r.nombre },
  { encabezado: 'Origen', render: (r) => r.origen },
  { encabezado: 'Destino', render: (r) => r.destino },
  { encabezado: 'Duración', render: (r) => formatearDuracion(r.duracion_min) },
  { encabezado: 'Distancia', render: (r) => `${r.distancia_km} km` },
]

export function RutasPage({ soloLectura = false }: { soloLectura?: boolean }) {
  return (
    <>
      <Seo titulo="Rutas" descripcion="Gestión de las rutas de transporte." noindex />
      <GestionCrud<Ruta, NuevaRuta, Ruta>
        titulo="Rutas"
        descripcion="Trayectos que cubre la empresa entre ciudades."
        singular="ruta"
        genero="f"
        servicio={rutasService}
        columnas={columnas}
        describir={(r) => r.nombre}
        advertenciaEliminar="También se eliminarán los horarios de esta ruta."
        soloLectura={soloLectura}
        renderFormulario={(props) => <RutaForm {...props} />}
      />
    </>
  )
}
