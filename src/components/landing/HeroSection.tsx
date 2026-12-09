import { Link } from 'react-router-dom'
import heroBus from '../../assets/hero-bus.svg'
import { LEMA_EMPRESA, NOMBRE_EMPRESA } from '../../config/empresa'
import './landing.css'

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="titulo-hero">
      <div className="contenedor hero__contenido">
        <div>
          <h1 id="titulo-hero">Viaja seguro entre las ciudades de Bolivia con {NOMBRE_EMPRESA}</h1>
          <p>{LEMA_EMPRESA}. Consulta nuestras rutas, vehículos y horarios.</p>
          <div className="hero__acciones">
            <Link to="/#rutas" className="btn btn-acento">
              Ver rutas
            </Link>
            <Link to="/login" className="btn btn-secundario hero__btn-claro">
              Iniciar sesión
            </Link>
          </div>
        </div>
        <img
          src={heroBus}
          alt="Ilustración de un bus de pasajeros circulando por una carretera de montaña"
          width="480"
          height="300"
        />
      </div>
    </section>
  )
}
