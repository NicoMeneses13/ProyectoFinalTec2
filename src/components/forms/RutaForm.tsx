import { useState, type FormEvent } from 'react'
import type { FormularioProps, NuevaRuta, Ruta } from '../../interfaces'
import { decimalEnRango, enteroEnRango, hayErrores, textoMinimo, type Errores } from '../../utils/validaciones'
import { AccionesFormulario } from './AccionesFormulario'
import { Campo } from './Campo'

interface Valores {
  nombre: string
  origen: string
  destino: string
  duracion_min: string
  distancia_km: string
  descripcion: string
}

function validar(v: Valores): Errores<keyof Valores> {
  const errores: Errores<keyof Valores> = {}
  errores.nombre = textoMinimo(v.nombre, 5, 80)
  errores.origen = textoMinimo(v.origen, 3, 40)
  errores.destino = textoMinimo(v.destino, 3, 40)
  if (!errores.origen && !errores.destino && v.origen.trim().toLowerCase() === v.destino.trim().toLowerCase()) {
    errores.destino = 'El destino debe ser distinto del origen.'
  }
  errores.duracion_min = enteroEnRango(v.duracion_min, 1, 3000)
  errores.distancia_km = decimalEnRango(v.distancia_km, 1, 5000)
  // La descripción es opcional, pero si se escribe debe tener sentido
  if (v.descripcion.trim() !== '') {
    errores.descripcion = textoMinimo(v.descripcion, 10, 200)
  }
  return errores
}

export function RutaForm({ inicial, guardando, onGuardar, onCancelar }: FormularioProps<NuevaRuta, Ruta>) {
  const [valores, setValores] = useState<Valores>({
    nombre: inicial?.nombre ?? '',
    origen: inicial?.origen ?? '',
    destino: inicial?.destino ?? '',
    duracion_min: inicial ? String(inicial.duracion_min) : '',
    distancia_km: inicial ? String(inicial.distancia_km) : '',
    descripcion: inicial?.descripcion ?? '',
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
      nombre: valores.nombre.trim(),
      origen: valores.origen.trim(),
      destino: valores.destino.trim(),
      duracion_min: Number(valores.duracion_min),
      distancia_km: Number(valores.distancia_km),
      descripcion: valores.descripcion.trim() === '' ? null : valores.descripcion.trim(),
    })
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Campo id="nombre" etiqueta="Nombre de la ruta" obligatorio valor={valores.nombre} onCambio={(v) => cambiar('nombre', v)} error={errores.nombre} ayuda="Ejemplo: La Paz - Oruro" maxLength={80} />
      <Campo id="origen" etiqueta="Origen" obligatorio valor={valores.origen} onCambio={(v) => cambiar('origen', v)} error={errores.origen} maxLength={40} />
      <Campo id="destino" etiqueta="Destino" obligatorio valor={valores.destino} onCambio={(v) => cambiar('destino', v)} error={errores.destino} maxLength={40} />
      <Campo id="duracion" etiqueta="Duración (minutos)" obligatorio tipo="number" min={1} max={3000} valor={valores.duracion_min} onCambio={(v) => cambiar('duracion_min', v)} error={errores.duracion_min} />
      <Campo id="distancia" etiqueta="Distancia (km)" obligatorio tipo="number" min={1} max={5000} step="any" valor={valores.distancia_km} onCambio={(v) => cambiar('distancia_km', v)} error={errores.distancia_km} />
      <Campo id="descripcion" etiqueta="Descripción" tipo="textarea" valor={valores.descripcion} onCambio={(v) => cambiar('descripcion', v)} error={errores.descripcion} ayuda="Opcional. Si la escribes, mínimo 10 caracteres." maxLength={200} />
      <AccionesFormulario guardando={guardando} onCancelar={onCancelar} />
    </form>
  )
}
