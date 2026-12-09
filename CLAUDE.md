# Project context – Proyecto Final, Tecnologías Web II (SIS-215)

## Student and assigned topic
- **Student:** Nicolas Meneses Jordan
- **Topic (Rubro/temática):** Sistema de Transporte
- **Main functionality:** Gestión de vehículos, rutas y horarios (management of vehicles, routes and schedules)
- **Modality:** individual, mandatory defense
- **Zip deliverable name:** the assignment says "primer nombre primer apellido" (example `juanperez.zip`), so the file is **`nicolasmeneses.zip`** (the compressed `src` folder)
- The app's user-facing text should be in **Spanish** (the course is in Spanish).

## Source documents (the student will attach both PDFs)
1. **`ProyectoFinal.pdf` – THE ACTUAL ASSIGNMENT. Follow this one.**
2. `Guia_de_defensa_-_React_JWT_SEO.pdf` – a defense guide for a *different*, earlier class exercise (university theme: cursos/docentes/estudiantes, roles rector/docente/estudiante, PHP API `apiusr` on XAMPP). **Do NOT follow its topic, roles or endpoints.** It's only useful as a reference for code patterns the teacher already knows from class: `AuthContext` with `useAuth()`, an Axios instance with an interceptor that adds `Authorization: Bearer <token>`, `ProtectedRoute` with loading / no user / wrong role checks, a session check on load (verify endpoint), `PublicLayout` + `MainLayout`, a reusable `Seo` component with React Helmet Async, a card component that gets data through props, `useEffect(() => {...}, [])` to load data, `public/robots.txt`, `noindex` on the 404 page. Reusing these patterns makes the code easier to defend.

## Requirements from ProyectoFinal.pdf (summary)
- **Tech:** React, TypeScript, React Router, REST APIs via Fetch or Axios, Git and GitHub, plus any other libraries needed.
- **Required folders (minimum):** `components`, `pages`, `services`, `routes`, `interfaces` or `types`, `assets`. Organization and component reuse are graded.
- **Pages (minimum):** landing page with **at least 3 informational sections** about the company/business; Login; main CRUD page (admin role); view-only page (guest role); 404.
- **Backend:** consume **one users API with 2 roles** and **another API that returns the records to manage**. The main table depends on the topic (here: vehicles/routes/schedules). The API can be built for this project or be an existing online API.
- **JWT:** login, receive JWT, keep the session (persistence across reloads), logout, protect private routes.
- **Roles (exactly these two):**
  - **Administrador:** log in, view, create, edit and delete records.
  - **Invitado:** log in and view records only. Can't create, edit or delete records or manage users.
  - The permission difference must be **visible**: protected routes, menus, restricted components/buttons.
  - The admin interface must use the **same colors and styles as the landing page**.
- **API usage:** GET, POST, PUT, DELETE at minimum.
- **Forms and validation:** login form plus CRUD forms. Validate required fields, minimum text length and value formats, and show visible error messages.
- **Responsive:** mobile, tablet, desktop.
- **UX/UI and accessibility:** intuitive navigation, consistent design, success and error messages, `<label>`s, image `alt` text, good contrast.
- **Basic security:** route protection, input validation, error handling, actions restricted by role.
- **SEO:** dynamic title per page, meta description, basic Open Graph, semantic HTML, `alt` on images.
- **Deployment:** **Vercel**, and the URL must work during the defense.
- **Optional:** React templates are allowed (Material Dashboard, CoreUI, AdminLTE React, Argon, MUI templates).
- **Deliverables:** (1) `src` zipped as `nicolasmeneses.zip`; (2) deployed URL; (3) **technical report PDF**, at least 5 pages: cover, introduction, objectives, technologies used, system architecture, screenshots, component descriptions, deployment evidence, conclusions; (4) presentation and defense.
- **Defense:** the teacher may ask for explanations of the code, components and API usage, and demos of JWT, roles and the deployment.

### Rubric (100 points)
| Criterion | Pts |
|---|---|
| React + TypeScript architecture (organization, components, good practices) | 10 |
| Navigation and routes | 5 |
| Correct REST API usage | 10 |
| JWT (login, logout, session persistence) | 10 |
| Roles and route protection | 10 |
| Working CRUD of the main entity | 10 |
| Forms and validation | 10 |
| Responsive design | 10 |
| UX/UI and accessibility | 5 |
| Basic frontend security | 5 |
| SEO (title, meta description, Open Graph, alt, semantic HTML) | 10 |
| Working deployment on Vercel or another host | 5 |

## Current state of the project folder
`C:\Users\nicom\OneDrive\Escritorio\React\proyecto-final`
- Still the **untouched Vite starter template** (package name `proyecto-base`): React 19.3, react-dom 19.3, TypeScript ~7.0, Vite 8.3, `@vitejs/plugin-react` 6.1, oxlint. Scripts: `dev`, `build` (`tsc -b && vite build`), `lint` (oxlint), `preview`.
- `src/` only has the demo `App.tsx` (counter), `App.css`, `index.css`, `main.tsx` and `assets/` (hero.png, react.svg, vite.svg). `index.html` has `lang="en"` and title `proyecto-base`, which need changing.
- `node_modules` is installed, but only for the packages above. React Router, Axios and React Helmet Async are **not installed yet**.
- No Git repo, GitHub repo or Vercel project yet, as far as we know.
- Nothing has been built yet. We stopped at planning.

## Proposed plan (by parts)
| # | Part | Content | Rubric |
|---|---|---|---|
| 0 | Setup | install `react-router-dom`, `axios`, `react-helmet-async` (it may need `--legacy-peer-deps` with React 19; check); remove demo code; create the required folders; `git init` | Architecture 10 |
| 1 | Backend | users API with 2 roles + JWT; transport data API (vehículos, rutas, horarios) | needed for everything |
| 2 | Services + types | `services/` (auth + one service per entity) with GET/POST/PUT/DELETE; interfaces in `types/` | API 10 |
| 3 | JWT auth | `AuthContext` + `useAuth`: login, store token, verify session on load, logout | JWT 10 |
| 4 | Routing + roles | `AppRoutes`, `ProtectedRoute` by role, 404, menus that change by role | Routes 5 + Roles 10 |
| 5 | Landing + SEO | Header (logo + menu), Hero, 3+ sections (e.g. servicios, rutas destacadas from the API, nosotros/flota, contacto), Footer; `Seo` component (title, description, OG), `lang="es"`, `robots.txt`, alt text, semantic HTML | SEO 10 |
| 6 | Admin CRUD | tables plus create/edit/delete, delete confirmation, success/error messages | CRUD 10 |
| 7 | Forms + validation | login + CRUD forms; e.g. license plate format, numeric capacity, HH:MM times, minimum lengths, required fields | Forms 10 |
| 8 | Guest page | read-only view of the same data, same styles; no action buttons | part of roles |
| 9 | Responsive / UX / security | mobile/tablet/desktop, labels, contrast, input validation, error handling | 10 + 5 + 5 |
| 10 | Deploy | GitHub repo, Vercel, `vercel.json` with a rewrite to `index.html` so React Router routes don't 404 on refresh; environment variable for the API URL | Deploy 5 |
| 11 | Report + defense | technical report PDF (5+ pages, sections listed above), demo script, `nicolasmeneses.zip` | deliverables |

Suggested order: 0, then 1, 2, 3, 4, then the rest. Everything depends on the API and auth.

## Proposed domain model (not confirmed yet)
- **Usuario:** id, usuario, password (hashed), rol (`admin` | `invitado`)
- **Vehiculo:** id, placa (license plate), marca, modelo, capacidad, tipo (bus/minibus/…), estado (activo/mantenimiento)
- **Ruta:** id, nombre, origen, destino, duracion, distancia, descripcion
- **Horario:** id, rutaId, vehiculoId, horaSalida, horaLlegada, dias
- Rename fields as needed; the student hasn't confirmed this.

## Key technical constraint
The site must run on **Vercel**, so the backend must be **online**. A PHP API on local XAMPP (like the class example) will NOT be reachable from the deployed site.

## DECISIONS MADE (supersede the open decisions below where they overlap)
- **Backend: Supabase** (student rejected own Express API, XAMPP/MySQL and Neon). Supabase Auth = users API (JWT), PostgREST (`/rest/v1/...`) = records API. Call both with **Axios** directly (not supabase-js) so GET/POST/PUT(PATCH)/DELETE are explicit and explainable. Roles live in `public.perfiles.rol` (`admin` | `invitado`); RLS enforces them server-side. Script: `database/supabase.sql`. Env vars in `.env.local`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (see `.env.example`).
- **CRUD scope:** all 3 entities (vehiculos, rutas, horarios). Tables: `vehiculos(placa, marca, modelo, capacidad, tipo, estado)`, `rutas(nombre, origen, destino, duracion_min, distancia_km, descripcion)`, `horarios(ruta_id, vehiculo_id, hora_salida, hora_llegada, dias)`.
- **Styling:** plain CSS with a shared palette (no UI library).
- **Part 0 (setup) is DONE:** folders created, demo removed, `git init` on `main` (no commits yet).
- **Steps 1-10 DONE (as of 2026-12-09):** services, JWT auth, routes/roles, landing+SEO, CRUD (+validation), responsive/security pass, deploy. Deployed URL: https://proyectofinaltec2.vercel.app/ (GitHub repo `NicoMeneses13/ProyectoFinalTec2`, branch `main`, Vercel auto-deploys on push). `vercel.json` has the SPA rewrite + security headers/CSP (CSP only allows `https://*.supabase.co` for connections). The `id` columns are `generated by default` (needed for PUT).
- **Remaining:** (a) student tests the full flow in production as admin and invitado; (b) technical report PDF (5+ pages, sections in the requirements list above); (c) `nicolasmeneses.zip` of `src`; (d) defense demo script; (e) delivery/defense date still unknown.
- Student must create the Supabase project and users personally; never ask for passwords or the project keys in chat.

## OPEN DECISIONS – ask the student before building
1. **Backend option:**
   - **A) (recommended)** own API: small Node/Express (or Vercel serverless functions) with JWT, 2 roles and the transport tables, on a free hosted database, deployed free. Real CRUD persistence, the easiest to explain in the defense.
   - **B)** existing online APIs, e.g. DummyJSON for the JWT login plus MockAPI for the transport data. Faster, but less control: roles have to be adapted, harder to explain.
   - **C)** PHP like in class, only if the teacher has a PHP hosting service in mind.
2. **CRUD scope:** all three entities (vehículos, rutas, horarios), or one main table (e.g. rutas) with the others as supporting data.
3. **Deadline:** delivery and defense date (unknown so far).
4. **Accounts:** does the student have GitHub and Vercel accounts? The student logs in personally; never handle their passwords.
5. **Styling:** plain CSS with a consistent palette (suggested: easy to explain, keeps landing and admin pages consistent), or a library/template (Bootstrap, MUI, CoreUI…).
6. **Logo/images:** does the student have a logo or images for the transport company? Otherwise make an original simple logo and use `alt` text everywhere.

## Working style
- The student wants to go **part by part** and understand each part, since there is a **mandatory oral defense**. After each part, briefly explain what was built and which files/lines to show the teacher.
- Keep the code readable and close to the class patterns over clever abstractions.
- Ask the student for any personal info or files needed; they offered to answer or send files.
