import { Helmet } from 'react-helmet-async'
import { NOMBRE_EMPRESA } from '../config/empresa'

interface SeoProps {
  titulo: string
  descripcion: string
  noindex?: boolean // true = que Google NO indexe esta página (login, paneles, 404)
  imagen?: string // URL absoluta de la imagen para compartir en redes
}

// Un solo componente para título dinámico, meta description y Open Graph.
// Cada página lo usa con sus propios textos.
export function Seo({ titulo, descripcion, noindex = false, imagen }: SeoProps) {
  const tituloCompleto = `${titulo} | ${NOMBRE_EMPRESA}`
  const url = window.location.href
  // Las redes sociales piden una URL absoluta: usamos la del sitio donde esté desplegado
  const urlImagen = imagen ?? `${window.location.origin}/og-image.png`

  return (
    <Helmet>
      <title>{tituloCompleto}</title>
      <meta name="description" content={descripcion} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph: cómo se ve el enlace al compartirlo */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={NOMBRE_EMPRESA} />
      <meta property="og:title" content={tituloCompleto} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="es_BO" />
      <meta property="og:image" content={urlImagen} />
      <meta property="og:image:alt" content={`Bus de ${NOMBRE_EMPRESA} en una carretera de montaña`} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  )
}
