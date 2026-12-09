import './landing.css'

const servicios = [
  {
    icono: '🚌',
    titulo: 'Viajes interdepartamentales',
    texto: 'Conectamos las principales ciudades del país con salidas diarias y servicio directo.',
  },
  {
    icono: '🕒',
    titulo: 'Horarios puntuales',
    texto: 'Salidas y llegadas programadas para que planifiques tu viaje con tranquilidad.',
  },
  {
    icono: '🛡️',
    titulo: 'Flota con mantenimiento',
    texto: 'Todos nuestros vehículos pasan revisiones periódicas para cuidar a los pasajeros.',
  },
]

export function ServiciosSection() {
  return (
    <section id="servicios" className="seccion" aria-labelledby="titulo-servicios">
      <div className="contenedor">
        <h2 id="titulo-servicios">Nuestros servicios</h2>
        <p className="seccion__intro">Lo que hacemos para que cada viaje sea cómodo y seguro.</p>
        <div className="grilla">
          {servicios.map((s) => (
            <article key={s.titulo} className="tarjeta">
              <p className="servicio__icono" aria-hidden="true">
                {s.icono}
              </p>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
