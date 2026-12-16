import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// If the keys are missing, the app runs in offline mode (data stays in this browser only).
export const supabase = url && key ? createClient(url, key) : null