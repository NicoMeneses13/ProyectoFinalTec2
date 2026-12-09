import { ContactoSection } from '../components/landing/ContactoSection'
import { HeroSection } from '../components/landing/HeroSection'
import { NosotrosSection } from '../components/landing/NosotrosSection'
import { RutasDestacadasSection } from '../components/landing/RutasDestacadasSection'
import { ServiciosSection } from '../components/landing/ServiciosSection'
import { Seo } from '../components/Seo'
import { LEMA_EMPRESA } from '../config/empresa'

export function LandingPage() {
  return (
    <>
      <Seo
        titulo="Transporte interdepartamental"
        descripcion={`${LEMA_EMPRESA}. Conoce nuestras rutas, servicios y horarios de viaje entre las principales ciudades de Bolivia.`}
      />
      <HeroSection />
      <ServiciosSection />
      <RutasDestacadasSection />
      <NosotrosSection />
      <ContactoSection />
    </>
  )
}
