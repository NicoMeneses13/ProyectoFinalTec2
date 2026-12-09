import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/MainLayout'
import { PublicLayout } from '../components/PublicLayout'
import { AccesoDenegadoPage } from '../pages/AccesoDenegadoPage'
import { HorariosPage } from '../pages/HorariosPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RutasPage } from '../pages/RutasPage'
import { VehiculosPage } from '../pages/VehiculosPage'
import { ProtectedRoute } from './ProtectedRoute'

export function AppRoutes() {
  return (
    <Routes>
      {/* Públicas: comparten Header + Footer (PublicLayout) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/acceso-denegado" element={<AccesoDenegadoPage />} />
        {/* Cualquier otra dirección */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Solo administrador: CRUD completo (crear, editar, eliminar) */}
      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route element={<MainLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/vehiculos" replace />} />
          <Route path="/admin/vehiculos" element={<VehiculosPage />} />
          <Route path="/admin/rutas" element={<RutasPage />} />
          <Route path="/admin/horarios" element={<HorariosPage />} />
        </Route>
      </Route>

      {/* Invitado (y admin): las mismas pantallas, pero de solo lectura */}
      <Route element={<ProtectedRoute roles={['admin', 'invitado']} />}>
        <Route element={<MainLayout />}>
          <Route path="/consulta" element={<Navigate to="/consulta/vehiculos" replace />} />
          <Route path="/consulta/vehiculos" element={<VehiculosPage soloLectura />} />
          <Route path="/consulta/rutas" element={<RutasPage soloLectura />} />
          <Route path="/consulta/horarios" element={<HorariosPage soloLectura />} />
        </Route>
      </Route>
    </Routes>
  )
}
