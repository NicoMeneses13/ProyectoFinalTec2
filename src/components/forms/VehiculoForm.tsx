import { useState, type FormEvent } from 'react'
import type { EstadoVehiculo, FormularioProps, NuevoVehiculo, TipoVehiculo, Vehiculo } from '../../interfaces'
import { enteroEnRango, hayErrores, textoMinimo, type Errores } from '../../utils/validaciones'
import { AccionesFormulario } from './AccionesFormulario'
import { Campo } from './Campo'

interface Valores {
  placa: string
  marca: string
  modelo: string
  capacidad: string
  tipo: string
  estado: string
}

const TIPOS = [
  { valor: 'bus', texto: 'Bus' },
  { valor: 'minibus', texto: 'Minibús' },
  { valor: 'microbus', texto: 'Microbús' },
]
const ESTADOS = [
  { valor: 'activo', texto: 'Activo' },
  { valor: 'mantenimiento', texto: 'En mantenimiento' },
]

// Formato de placa boliviana: 4 números, guion y 3 letras (ej. 2345-ABC)
const PATRON_PLACA = /^\d{4}-[A-Z]{3}$/

function validar(v: Valores): Errores<keyof Valores> {
  const errores: Errores<keyof Valores> = {}
  if (v.placa.trim() === '') {
    errores.placa = 'Campo obligatorio.'
  } else if (!PATRON_PLACA.test(v.placa.trim().toUpperCase())) {
    errores.placa = 'Formato inválido: 4 números, guion y 3 letras (ejemplo 2345-ABC).'
  }
  errores.marca = textoMinimo(v.marca, 2, 40)
  errores.modelo = textoMinimo(v.modelo, 1, 40)
  errores.capacidad = enteroEnRango(v.capacidad, 1, 100)
  return errores
}

export function VehiculoForm({ inicial, guardando, onGuardar, onCancelar }: FormularioProps<NuevoVehiculo, Vehiculo>) {
  const [valores, setValores] = useState<Valores>({
    placa: inicial?.placa ?? '',
    marca: inicial?.marca ?? '',
    modelo: inicial?.modelo ?? '',
    capacidad: inicial ? String(inicial.capacidad) : '',
    tipo: inicial?.tipo ?? 'bus',
    estado: inicial?.estado ?? 'activo',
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
      placa: valores.placa.trim().toUpperCase(),
      marca: valores.marca.trim(),
      modelo: valores.modelo.trim(),
      capacidad: Number(valores.capacidad),
      tipo: valores.tipo as TipoVehiculo,
      estado: valores.estado as EstadoVehiculo,
    })
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Campo
        id="placa"
        etiqueta="Placa"
        obligatorio
        valor={valores.placa}
        onCambio={(v) => cambiar('placa', v)}
        error={errores.placa}
        ayuda="Ejemplo: 2345-ABC"
        maxLength={8}
      />
      <Campo id="marca" etiqueta="Marca" obligatorio valor={valores.marca} onCambio={(v) => cambiar('marca', v)} error={errores.marca} maxLength={40} />
      <Campo id="modelo" etiqueta="Modelo" obligatorio valor={valores.modelo} onCambio={(v) => cambiar('modelo', v)} error={errores.modelo} maxLength={40} />
      <Campo
        id="capacidad"
        etiqueta="Capacidad (pasajeros)"
        obligatorio
        tipo="number"
        min={1}
        max={100}
        valor={valores.capacidad}
        onCambio={(v) => cambiar('capacidad', v)}
        error={errores.capacidad}
      />
      <Campo id="tipo" etiqueta="Tipo" tipo="select" opciones={TIPOS} valor={valores.tipo} onCambio={(v) => cambiar('tipo', v)} />
      <Campo id="estado" etiqueta="Estado" tipo="select" opciones={ESTADOS} valor={valores.estado} onCambio={(v) => cambiar('estado', v)} />
      <AccionesFormulario guardando={guardando} onCancelar={onCancelar} />
    </form>
  )
}
