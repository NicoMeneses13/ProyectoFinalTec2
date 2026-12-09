export interface Opcion {
  valor: string
  texto: string
}

interface CampoProps {
  id: string
  etiqueta: string
  valor: string
  onCambio: (valor: string) => void
  error?: string
  tipo?: 'text' | 'number' | 'time' | 'textarea' | 'select'
  opciones?: Opcion[] // solo para tipo "select"
  obligatorio?: boolean
  ayuda?: string
  placeholder?: string
  maxLength?: number
  min?: number
  max?: number
  step?: string
}

// Campo de formulario reutilizable: etiqueta + control + ayuda + mensaje de error.
// Todos los formularios del proyecto lo usan, así se ven y se comportan igual.
export function Campo({
  id,
  etiqueta,
  valor,
  onCambio,
  error,
  tipo = 'text',
  opciones = [],
  obligatorio = false,
  ayuda,
  placeholder,
  maxLength,
  min,
  max,
  step,
}: CampoProps) {
  const idError = `${id}-error`
  const idAyuda = `${id}-ayuda`
  // Lectores de pantalla: asociamos el control con su ayuda y su error
  const describedBy = [ayuda ? idAyuda : '', error ? idError : ''].filter(Boolean).join(' ') || undefined

  const comunes = {
    id,
    value: valor,
    'aria-invalid': Boolean(error),
    'aria-required': obligatorio,
    'aria-describedby': describedBy,
  }

  return (
    <div className="campo">
      <label htmlFor={id}>
        {etiqueta}
        {obligatorio && <span aria-hidden="true"> *</span>}
      </label>

      {tipo === 'select' ? (
        <select {...comunes} onChange={(e) => onCambio(e.target.value)}>
          {opciones.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.texto}
            </option>
          ))}
        </select>
      ) : tipo === 'textarea' ? (
        <textarea
          {...comunes}
          rows={3}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => onCambio(e.target.value)}
        />
      ) : (
        <input
          {...comunes}
          type={tipo}
          maxLength={maxLength}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onCambio(e.target.value)}
        />
      )}

      {ayuda && (
        <p id={idAyuda} className="ayuda-campo">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={idError} role="alert" className="error-campo">
          {error}
        </p>
      )}
    </div>
  )
}
