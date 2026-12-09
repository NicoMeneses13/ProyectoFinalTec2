import { useEffect, useState } from 'react'
import type { Ruta } from '../../interfaces'
import { mensajeError, rutasService } from '../../services'
import { RutaCard } from '../RutaCard'
import './landing.css'

export function RutasDestacadasSection() {
  const [rutas, setRutas] = useState<Ruta[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // GET a la API al cargar la sección (las rutas son públicas)
  useEffect(() => {
    rutasService
      .listar()
      .then((datos) => setRutas(datos.slice(0, 3)))
      .catch((e) => setError(mensajeError(e)))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section id="rutas" className="seccion seccion--alterna" aria-labelledby="titulo-rutas">
      <div className="contenedor">
        <h2 id="titulo-rutas">Rutas destacadas</h2>
        <p className="seccion__intro">Algunos de los trayectos más solicitados por nuestros pasajeros.</p>

        {cargando && (
          <>
            <p role="status">Cargando rutas...</p>
            {/* Marcadores del mismo tamaño que las tarjetas: evitan que la página "salte" al cargar */}
            <div className="grilla" aria-hidden="true">
              <div className="tarjeta tarjeta--cargando" />
              <div className="tarjeta tarjeta--cargando" />
              <div className="tarjeta tarjeta--cargando" />
            </div>
          </>
        )}
        {error && (
          <p role="alert" className="alerta alerta-error">
            {error}
          </p>
        )}
        {!cargando && !error && rutas.length === 0 && <p>Pronto publicaremos nuestras rutas.</p>}

        <div className="grilla">
          {rutas.map((ruta) => (
            <RutaCard key={ruta.id} ruta={ruta} />
          ))}
        </div>
      </div>
    </section>
  )
}
