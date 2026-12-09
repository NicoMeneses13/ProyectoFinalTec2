# Sistema de Transporte (TransAndina)

Proyecto final de **Tecnologías Web II (SIS-215)**. Aplicación web para la gestión de **vehículos, rutas y horarios** de una empresa de transporte, con autenticación JWT y dos roles.

**Autor:** Nicolas Meneses Jordan

## Tecnologías

- React 19 + TypeScript + Vite
- React Router (rutas públicas y protegidas por rol)
- Axios (consumo de la API REST: GET, POST, PUT y DELETE)
- React Helmet Async (SEO: título, descripción y Open Graph por página)
- Supabase: Auth (usuarios y JWT) y base de datos PostgreSQL con API REST
- CSS propio con una paleta compartida entre la landing y el panel
- Despliegue en Vercel

## Roles

| Rol | Permisos |
|---|---|
| **Administrador** | Iniciar sesión, ver, crear, editar y eliminar vehículos, rutas y horarios |
| **Invitado** | Iniciar sesión y ver la información (solo lectura) |

El control se aplica en la interfaz (rutas y botones) **y** en la base de datos (políticas RLS en `database/supabase.sql`).

## Cómo ejecutarlo

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Crear el proyecto en [Supabase](https://supabase.com) y ejecutar `database/supabase.sql` en el *SQL Editor*.
3. Crear dos usuarios en *Authentication > Users* y asignar el rol admin al primero (instrucciones al final del script SQL).
4. Copiar `.env.example` como `.env.local` y completar la URL y la clave pública (anon) del proyecto.
5. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisión de tipos y compilación para producción |
| `npm run lint` | Análisis estático con Oxlint |
| `npm run preview` | Vista previa de la compilación |

## Estructura de `src/`

```
assets/       logo e ilustraciones
components/   piezas reutilizables (Header, Footer, TablaDatos, Modal, GestionCrud, Seo...)
  forms/      campos y formularios (Campo, VehiculoForm, RutaForm, HorarioForm)
  landing/    secciones de la página de inicio
config/       datos de la empresa
context/      AuthContext y AuthProvider (sesión JWT)
hooks/        useAuth, useCrud
interfaces/   tipos de TypeScript
pages/        páginas (landing, login, vehículos, rutas, horarios, 404...)
routes/       AppRoutes y ProtectedRoute
services/     cliente Axios y un servicio por entidad
utils/        validaciones y formatos
```

## Rutas

| Ruta | Acceso |
|---|---|
| `/`, `/login`, `/acceso-denegado` | Públicas |
| `/admin/vehiculos`, `/admin/rutas`, `/admin/horarios` | Solo administrador (CRUD) |
| `/consulta/vehiculos`, `/consulta/rutas`, `/consulta/horarios` | Administrador e invitado (solo lectura) |

## Despliegue en Vercel

Vercel detecta Vite automáticamente. Hay que definir las variables de entorno `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. El archivo `vercel.json` redirige todas las rutas a `index.html` (necesario para React Router) y agrega cabeceras de seguridad.
