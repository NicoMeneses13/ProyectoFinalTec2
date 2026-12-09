import type { Ruta } from '../interfaces'
import { formatearDuracion } from '../utils/formato'
import './RutaCard.css'

// Tarjeta reutilizable: recibe la ruta por props (misma idea que la card de clase)
export function RutaCard({ ruta }: { ruta: Ruta }) {
  return (
    <article className="ruta-card tarjeta">
      <h3>{ruta.nombre}</h3>
      <p className="ruta-card__trayecto">
        {ruta.origen} <span aria-label="a">→</span> {ruta.destino}
      </p>
      <ul className="ruta-card__datos">
        <li>
          <strong>Duración:</strong> {formatearDuracion(ruta.duracion_min)}
        </li>
        <li>
          <strong>Distancia:</strong> {ruta.distancia_km} km
        </li>
      </ul>
      {ruta.descripcion && <p>{ruta.descripcion}</p>}
    </article>
  )
}
