import { CONTACTO } from '../../config/empresa'
import './landing.css'

export function ContactoSection() {
  return (
    <section id="contacto" className="seccion seccion--alterna" aria-labelledby="titulo-contacto">
      <div className="contenedor">
        <h2 id="titulo-contacto">Contacto</h2>
        <p className="seccion__intro">Estamos para ayudarte a planificar tu viaje.</p>
        <address className="tarjeta contacto">
          <p>
            <strong>Dirección:</strong> {CONTACTO.direccion}
          </p>
          <p>
            <strong>Teléfono:</strong> <a href={`tel:${CONTACTO.telefono.replace(/\s/g, '')}`}>{CONTACTO.telefono}</a>
          </p>
          <p>
            <strong>Correo:</strong> <a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
          </p>
          <p>
            <strong>Atención:</strong> {CONTACTO.horario}
          </p>
        </address>
      </div>
    </section>
  )
}
