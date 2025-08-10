import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'
import { env, validateEnv } from './env'

// Validate environment variables on import
validateEnv()

const supabaseUrl = env.SUPABASE_URL
const supabaseAnonKey = env.SUPABASE_ANON_KEY

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Helper function to handle Supabase errors
export const handleSupabaseError = (error: any) => {
  console.error('Supabase error:', error)
  if (error?.message) {
    throw new Error(error.message)
  }
  throw new Error('An unexpected error occurred')
}
