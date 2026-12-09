// Variables de entorno (archivo .env.local, ver .env.example)
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!url || !key) {
  throw new Error('Faltan VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.local')
}

export const SUPABASE_URL: string = url
export const SUPABASE_ANON_KEY: string = key
