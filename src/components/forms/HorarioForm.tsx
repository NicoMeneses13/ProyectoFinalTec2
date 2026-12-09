import { useEffect, useState, type FormEvent } from 'react'
import type { FormularioProps, HorarioDetalle, NuevoHorario, Ruta, Vehiculo } from '../../interfaces'
import { mensajeError, rutasService, vehiculosService } from '../../services'
import { formatearHora } from '../../utils/formato'
import { hayErrores, horaValida, seleccionObligatoria, textoMinimo, type Errores } from '../../utils/validaciones'
import { AccionesFormulario } from './AccionesFormulario'
import { Campo } from './Campo'

interface Valores {
  ruta_id: string
  vehiculo_id: string
  hora_salida: string
  hora_llegada: string
  dias: string
}

function validar(v: Valores): Errores<keyof Valores> {
  const errores: Errores<keyof Valores> = {}
  errores.ruta_id = seleccionObligatoria(v.ruta_id, 'Selecciona una ruta.')
  errores.vehiculo_id = seleccionObligatoria(v.vehiculo_id, 'Selecciona un vehículo.')
  errores.hora_salida = horaValida(v.hora_salida)
  errores.hora_llegada = horaValida(v.hora_llegada)
  errores.dias = textoMinimo(v.dias, 5, 60)
  return errores
}

export function HorarioForm({ inicial, guardando, onGuardar, onCancelar }: FormularioProps<NuevoHorario, HorarioDetalle>) {
  // Este formulario necesita las listas de rutas y vehículos para los desplegables
  const [rutas, setRutas] = useState<Ruta[]>([])
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')

  useEffect(() => {
    Promise.all([rutasService.listar(), vehiculosService.listar()])
      .then(([r, v]) => {
        setRutas(r)
        setVehiculos(v)
      })
      .catch((e) => setErrorCarga(mensajeError(e)))
      .finally(() => setCargando(false))
  }, [])

  const [valores, setValores] = useState<Valores>({
    ruta_id: inicial ? String(inicial.ruta_id) : '',
    vehiculo_id: inicial ? String(inicial.vehiculo_id) : '',
    hora_salida: inicial ? formatearHora(inicial.hora_salida) : '',
    hora_llegada: inicial ? formatearHora(inicial.hora_llegada) : '',
    dias: inicial?.dias ?? '',
  })
  const [errores, setErrores] = useState<Errores<keyof Valores>>({})

  function cambiar(campo: keyof Valores, valor: string) {
    setValores((anterior) => ({ ...anterior, [campo]: valor }))
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    const nuevosErrores = validar(valores)
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onGuardar({
      ruta_id: Number(valores.ruta_id),
      vehiculo_id: Number(valores.vehiculo_id),
      hora_salida: valores.hora_salida,
      hora_llegada: valores.hora_llegada,
      dias: valores.dias.trim(),
    })
  }

  if (cargando) return <p role="status">Cargando rutas y vehículos...</p>
  if (errorCarga) {
    return (
      <>
        <p className="alerta alerta-error" role="alert">
          {errorCarga}
        </p>
        <div className="acciones-form">
          <button type="button" className="btn btn-secundario" onClick={onCancelar}>
            Cerrar
          </button>
        </div>
      </>
    )
  }

  const opcionesRutas = [
    { valor: '', texto: 'Selecciona una ruta...' },
    ...rutas.map((r) => ({ valor: String(r.id), texto: r.nombre })),
  ]
  const opcionesVehiculos = [
    { valor: '', texto: 'Selecciona un vehículo...' },
    ...vehiculos.map((v) => ({
      valor: String(v.id),
      texto: `${v.placa} - ${v.marca} ${v.modelo}${v.estado === 'mantenimiento' ? ' (en mantenimiento)' : ''}`,
    })),
  ]

  return (
    <form onSubmit={enviar} noValidate>
      <Campo id="ruta" etiqueta="Ruta" obligatorio tipo="select" opciones={opcionesRutas} valor={valores.ruta_id} onCambio={(v) => cambiar('ruta_id', v)} error={errores.ruta_id} />
      <Campo id="vehiculo" etiqueta="Vehículo" obligatorio tipo="select" opciones={opcionesVehiculos} valor={valores.vehiculo_id} onCambio={(v) => cambiar('vehiculo_id', v)} error={errores.vehiculo_id} />
      <Campo id="salida" etiqueta="Hora de salida" obligatorio tipo="time" valor={valores.hora_salida} onCambio={(v) => cambiar('hora_salida', v)} error={errores.hora_salida} />
      <Campo id="llegada" etiqueta="Hora de llegada" obligatorio tipo="time" valor={valores.hora_llegada} onCambio={(v) => cambiar('hora_llegada', v)} error={errores.hora_llegada} ayuda="Puede ser al día siguiente (ejemplo: sale 21:00, llega 04:00)." />
      <Campo id="dias" etiqueta="Días de servicio" obligatorio valor={valores.dias} onCambio={(v) => cambiar('dias', v)} error={errores.dias} ayuda="Ejemplo: Lunes a Viernes" maxLength={60} />
      <AccionesFormulario guardando={guardando} onCancelar={onCancelar} />
    </form>
  )
}
