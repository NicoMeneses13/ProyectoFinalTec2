interface AccionesFormularioProps {
  guardando: boolean
  onCancelar: () => void
}

// Botones Cancelar / Guardar que se repiten en todos los formularios
export function AccionesFormulario({ guardando, onCancelar }: AccionesFormularioProps) {
  return (
    <div className="acciones-form">
      <button type="button" className="btn btn-secundario" onClick={onCancelar} disabled={guardando}>
        Cancelar
      </button>
      <button type="submit" className="btn btn-primario" disabled={guardando}>
        {guardando ? 'Guardando...' : 'Guardar'}
      </button>
    </div>
  )
}
