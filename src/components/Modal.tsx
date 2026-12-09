import { useEffect, useRef, useId, type ReactNode } from 'react'
import './Modal.css'

interface ModalProps {
  abierto: boolean
  titulo: string
  onCerrar: () => void
  children: ReactNode
}

// Ventana emergente accesible. Usa la etiqueta nativa <dialog>, que ya se encarga de
// atrapar el foco dentro de la ventana, cerrar con la tecla Esc y devolver el foco al cerrar.
export function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const idTitulo = useId()

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (abierto && !d.open) d.showModal()
    if (!abierto && d.open) d.close()
  }, [abierto])

  return (
    <dialog ref={dialogo} className="modal" aria-labelledby={idTitulo} onClose={onCerrar}>
      {/* El contenido solo existe mientras está abierto: así el formulario siempre empieza limpio */}
      {abierto && (
        <div className="modal__contenido">
          <h2 id={idTitulo}>{titulo}</h2>
          {children}
        </div>
      )}
    </dialog>
  )
}
