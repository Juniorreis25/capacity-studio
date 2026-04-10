import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/src/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Cliente para uso no frontend (anon key)
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Cliente para uso no servidor (service role — operações de escrita)
export const supabaseAdmin = createClient<Database>(supabaseUrl, supabaseServiceKey)
