import { GestionCrud } from '../components/GestionCrud'
import { Seo } from '../components/Seo'
import { VehiculoForm } from '../components/forms/VehiculoForm'
import type { Columna } from '../components/TablaDatos'
import type { NuevoVehiculo, Vehiculo } from '../interfaces'
import { vehiculosService } from '../services'

const columnas: Columna<Vehiculo>[] = [
  { encabezado: 'Placa', render: (v) => v.placa },
  { encabezado: 'Marca', render: (v) => v.marca },
  { encabezado: 'Modelo', render: (v) => v.modelo },
  { encabezado: 'Capacidad', render: (v) => `${v.capacidad} pasajeros` },
  { encabezado: 'Tipo', render: (v) => v.tipo },
  {
    encabezado: 'Estado',
    render: (v) => (
      <span className={`badge badge-${v.estado}`}>{v.estado === 'activo' ? 'Activo' : 'En mantenimiento'}</span>
    ),
  },
]

export function VehiculosPage({ soloLectura = false }: { soloLectura?: boolean }) {
  return (
    <>
      <Seo titulo="Vehículos" descripcion="Gestión de la flota de vehículos." noindex />
      <GestionCrud<Vehiculo, NuevoVehiculo, Vehiculo>
        titulo="Vehículos"
        descripcion="Flota de buses, minibuses y microbuses de la empresa."
        singular="vehículo"
        genero="m"
        servicio={vehiculosService}
        columnas={columnas}
        describir={(v) => v.placa}
        advertenciaEliminar="También se eliminarán los horarios que usan este vehículo."
        soloLectura={soloLectura}
        renderFormulario={(props) => <VehiculoForm {...props} />}
      />
    </>
  )
}
