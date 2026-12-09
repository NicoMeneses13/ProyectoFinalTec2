// Props que recibe cualquier formulario del CRUD (vehículo, ruta, horario)
//   Nuevo = los datos que envía el formulario
//   Lista = la fila que se está editando (o null si es un registro nuevo)
export interface FormularioProps<Nuevo, Lista> {
  inicial: Lista | null
  guardando: boolean
  onGuardar: (datos: Nuevo) => void
  onCancelar: () => void
}
