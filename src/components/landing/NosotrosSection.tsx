import { NOMBRE_EMPRESA } from '../../config/empresa'
import './landing.css'

const valores = [
  { titulo: 'Seguridad', texto: 'Conductores capacitados y vehículos revisados antes de cada salida.' },
  { titulo: 'Puntualidad', texto: 'Respetamos los horarios publicados para que llegues a tiempo.' },
  { titulo: 'Comodidad', texto: 'Asientos amplios y un servicio pensado para viajes largos.' },
]

export function NosotrosSection() {
  return (
    <section id="nosotros" className="seccion" aria-labelledby="titulo-nosotros">
      <div className="contenedor">
        <h2 id="titulo-nosotros">Sobre {NOMBRE_EMPRESA}</h2>
        <p className="seccion__intro">
          Somos una empresa de transporte que gestiona su flota, sus rutas y sus horarios con un
          sistema propio, para ofrecer información clara y actualizada a nuestros pasajeros.
        </p>
        <ul className="grilla lista-valores">
          {valores.map((v) => (
            <li key={v.titulo} className="tarjeta">
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
