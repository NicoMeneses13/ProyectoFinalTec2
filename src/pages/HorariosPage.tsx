import { GestionCrud } from '../components/GestionCrud'
import { Seo } from '../components/Seo'
import { HorarioForm } from '../components/forms/HorarioForm'
import type { Columna } from '../components/TablaDatos'
import type { Horario, HorarioDetalle, NuevoHorario } from '../interfaces'
import { horariosService } from '../services'
import { formatearHora } from '../utils/formato'

const columnas: Columna<HorarioDetalle>[] = [
  { encabezado: 'Ruta', render: (h) => h.rutas?.nombre ?? '—' },
  { encabezado: 'Vehículo', render: (h) => h.vehiculos?.placa ?? '—' },
  { encabezado: 'Salida', render: (h) => formatearHora(h.hora_salida) },
  { encabezado: 'Llegada', render: (h) => formatearHora(h.hora_llegada) },
  { encabezado: 'Días', render: (h) => h.dias },
]

export function HorariosPage({ soloLectura = false }: { soloLectura?: boolean }) {
  return (
    <>
      <Seo titulo="Horarios" descripcion="Gestión de los horarios de salida." noindex />
      <GestionCrud<Horario, NuevoHorario, HorarioDetalle>
        titulo="Horarios"
        descripcion="Salidas programadas de cada ruta con su vehículo asignado."
        singular="horario"
        genero="m"
        servicio={horariosService}
        columnas={columnas}
        describir={(h) => `${h.rutas?.nombre ?? 'ruta'} (${formatearHora(h.hora_salida)})`}
        soloLectura={soloLectura}
        renderFormulario={(props) => <HorarioForm {...props} />}
      />
    </>
  )
}
