import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { rutaPorRol } from '../routes/rutaPorRol'
import { mensajeError } from '../services'

interface ErroresLogin {
  email?: string
  password?: string
}

function validar(email: string, password: string): ErroresLogin {
  const errores: ErroresLogin = {}
  if (!email.trim()) {
    errores.email = 'El correo es obligatorio.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errores.email = 'Ingresa un correo válido, por ejemplo nombre@correo.com.'
  }
  if (!password) {
    errores.password = 'La contraseña es obligatoria.'
  } else if (password.length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres.'
  }
  return errores
}

export function LoginPage() {
  const { usuario, cargando, login, sesionExpirada } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errores, setErrores] = useState<ErroresLogin>({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Si ya hay sesión, no tiene sentido ver el login: vamos a su página
  if (!cargando && usuario) {
    return <Navigate to={rutaPorRol(usuario.rol)} replace />
  }

  async function manejarEnvio(e: FormEvent) {
    e.preventDefault()
    setErrorGeneral('')
    const nuevosErrores = validar(email, password)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    setEnviando(true)
    try {
      await login({ email: email.trim(), password })
      // al guardarse el usuario en el contexto, el "if" de arriba redirige solo
    } catch (error) {
      setErrorGeneral(mensajeError(error))
      setEnviando(false)
    }
  }

  return (
    <div className="pagina-centrada">
      <Seo
        titulo="Iniciar sesión"
        descripcion="Accede al sistema de gestión de vehículos, rutas y horarios con tu cuenta."
        noindex
      />
      <h1>Iniciar sesión</h1>
      {sesionExpirada && (
        <p className="alerta alerta-info" role="status">
          Tu sesión expiró. Inicia sesión nuevamente para continuar.
        </p>
      )}
      <form onSubmit={manejarEnvio} noValidate className="tarjeta">
        <div className="campo">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errores.email)}
            aria-describedby={errores.email ? 'error-email' : undefined}
          />
          {errores.email && (
            <p id="error-email" role="alert" className="error-campo">
              {errores.email}
            </p>
          )}
        </div>

        <div className="campo">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errores.password)}
            aria-describedby={errores.password ? 'error-password' : undefined}
          />
          {errores.password && (
            <p id="error-password" role="alert" className="error-campo">
              {errores.password}
            </p>
          )}
        </div>

        {errorGeneral && (
          <p role="alert" className="alerta alerta-error">
            {errorGeneral}
          </p>
        )}

        <button type="submit" className="btn btn-primario" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <p>
        <Link to="/">Volver al inicio</Link>
      </p>
    </div>
  )
}
