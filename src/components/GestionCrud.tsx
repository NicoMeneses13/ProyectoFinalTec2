import { useEffect, useState, type ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useCrud } from '../hooks/useCrud'
import type { FormularioProps } from '../interfaces'
import { mensajeError, type ServicioCrud } from '../services'
import { Modal } from './Modal'
import { TablaDatos, type Columna } from './TablaDatos'

interface GestionCrudProps<Fila, Nuevo, Lista extends { id: number }> {
  titulo: string // "Vehículos"
  descripcion: string
  singular: string // "vehículo"
  genero: 'm' | 'f' // para escribir "el vehículo" / "la ruta"
  servicio: ServicioCrud<Fila, Nuevo, Lista>
  columnas: Columna<Lista>[]
  describir: (fila: Lista) => string // texto que identifica la fila al confirmar el borrado
  advertenciaEliminar?: string
  soloLectura?: boolean
  renderFormulario: (props: FormularioProps<Nuevo, Lista>) => ReactNode
}

interface Mensaje {
  tipo: 'exito' | 'error'
  texto: string
}

// Pantalla completa de gestión de una entidad: tabla + crear + editar + eliminar.
// Se usa igual para vehículos, rutas y horarios; solo cambian las columnas y el formulario.
// Con soloLectura (o si el usuario no es admin) no aparece ningún botón de modificación.
export function GestionCrud<Fila, Nuevo, Lista extends { id: number }>({
  titulo,
  descripcion,
  singular,
  genero,
  servicio,
  columnas,
  describir,
  advertenciaEliminar,
  soloLectura = false,
  renderFormulario,
}: GestionCrudProps<Fila, Nuevo, Lista>) {
  const { esAdmin } = useAuth()
  const { items, cargando, error, reintentar, crear, actualizar, eliminar } = useCrud(servicio)

  // Doble control: la ruta debe ser de edición Y el usuario debe ser administrador
  const puedeEditar = esAdmin && !soloLectura

  const [formAbierto, setFormAbierto] = useState(false)
  const [editando, setEditando] = useState<Lista | null>(null)
  const [aEliminar, setAEliminar] = useState<Lista | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const [errorModal, setErrorModal] = useState('')
  const [mensaje, setMensaje] = useState<Mensaje | null>(null)

  const articulo = genero === 'm' ? 'el' : 'la'
  const nuevo = genero === 'm' ? 'Nuevo' : 'Nueva'

  // El mensaje de éxito/error desaparece solo a los 6 segundos
  useEffect(() => {
    if (!mensaje) return
    const temporizador = setTimeout(() => setMensaje(null), 6000)
    return () => clearTimeout(temporizador)
  }, [mensaje])

  function abrirNuevo() {
    setEditando(null)
    setErrorModal('')
    setFormAbierto(true)
  }

  function abrirEditar(fila: Lista) {
    setEditando(fila)
    setErrorModal('')
    setFormAbierto(true)
  }

  function cerrarFormulario() {
    setFormAbierto(false)
  }

  function cerrarConfirmacion() {
    setAEliminar(null)
  }

  async function guardar(datos: Nuevo) {
    setOcupado(true)
    setErrorModal('')
    try {
      if (editando) {
        await actualizar(editando.id, datos)
        setMensaje({ tipo: 'exito', texto: `Se actualizó ${articulo} ${singular} correctamente.` })
      } else {
        await crear(datos)
        setMensaje({ tipo: 'exito', texto: `Se creó ${articulo} ${singular} correctamente.` })
      }
      setFormAbierto(false)
    } catch (e) {
      setErrorModal(mensajeError(e))
    } finally {
      setOcupado(false)
    }
  }

  async function confirmarEliminar() {
    if (!aEliminar) return
    setOcupado(true)
    setErrorModal('')
    try {
      await eliminar(aEliminar.id)
      setMensaje({ tipo: 'exito', texto: `Se eliminó ${articulo} ${singular} correctamente.` })
      setAEliminar(null)
    } catch (e) {
      setErrorModal(mensajeError(e))
    } finally {
      setOcupado(false)
    }
  }

  return (
    <section className="gestion" aria-labelledby="titulo-gestion">
      <div className="gestion__encabezado">
        <div>
          <h1 id="titulo-gestion">{titulo}</h1>
          <p className="gestion__descripcion">{descripcion}</p>
        </div>
        {puedeEditar && (
          <button type="button" className="btn btn-primario" onClick={abrirNuevo}>
            {nuevo} {singular}
          </button>
        )}
      </div>

      {!puedeEditar && (
        <p className="alerta alerta-info">
          Modo solo lectura: puedes consultar la información, pero no modificarla.
        </p>
      )}

      {/* Mensajes de resultado: éxito (role=status) o error (role=alert) */}
      {mensaje && (
        <div
          className={`alerta ${mensaje.tipo === 'exito' ? 'alerta-exito' : 'alerta-error'}`}
          role={mensaje.tipo === 'exito' ? 'status' : 'alert'}
        >
          {mensaje.texto}
        </div>
      )}

      {cargando && <p role="status">Cargando {titulo.toLowerCase()}...</p>}

      {!cargando && error && (
        <div className="alerta alerta-error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn-secundario" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && (
        <TablaDatos
          titulo={`Listado de ${titulo.toLowerCase()}`}
          columnas={columnas}
          datos={items}
          textoVacio={`Todavía no hay ${titulo.toLowerCase()} registrados.`}
          acciones={
            puedeEditar
              ? (fila) => (
                  <>
                    <button type="button" className="btn btn-secundario" onClick={() => abrirEditar(fila)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-peligro"
                      onClick={() => {
                        setErrorModal('')
                        setAEliminar(fila)
                      }}
                    >
                      Eliminar
                    </button>
                  </>
                )
              : undefined
          }
        />
      )}

      {/* Ventana de crear / editar */}
      <Modal
        abierto={formAbierto}
        titulo={editando ? `Editar ${singular}` : `${nuevo} ${singular}`}
        onCerrar={cerrarFormulario}
      >
        {errorModal && (
          <p className="alerta alerta-error" role="alert">
            {errorModal}
          </p>
        )}
        {renderFormulario({
          inicial: editando,
          guardando: ocupado,
          onGuardar: guardar,
          onCancelar: cerrarFormulario,
        })}
      </Modal>

      {/* Ventana de confirmación antes de eliminar */}
      <Modal abierto={aEliminar !== null} titulo="Confirmar eliminación" onCerrar={cerrarConfirmacion}>
        {aEliminar && (
          <>
            <p>
              ¿Seguro que quieres eliminar {articulo} {singular} <strong>{describir(aEliminar)}</strong>? Esta
              acción no se puede deshacer.
            </p>
            {advertenciaEliminar && <p className="alerta alerta-info">{advertenciaEliminar}</p>}
            {errorModal && (
              <p className="alerta alerta-error" role="alert">
                {errorModal}
              </p>
            )}
            <div className="acciones-form">
              <button type="button" className="btn btn-secundario" onClick={cerrarConfirmacion} disabled={ocupado}>
                Cancelar
              </button>
              <button type="button" className="btn btn-peligro" onClick={confirmarEliminar} disabled={ocupado}>
                {ocupado ? 'Eliminando...' : 'Sí, eliminar'}
              </button>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}
