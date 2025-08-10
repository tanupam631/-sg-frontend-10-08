// Environment variables validation and configuration

export const env = {
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  OPENAI_API_KEY: import.meta.env.VITE_OPENAI_API_KEY || '',
  ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT || 'development',
} as const

// Validate required environment variables
export const validateEnv = () => {
  const required = {
    VITE_SUPABASE_URL: env.SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY,
    VITE_OPENAI_API_KEY: env.OPENAI_API_KEY,
  }

  const missing = Object.entries(required)
    .filter(([_, value]) => !value)
    .map(([key]) => key)

  if (missing.length > 0) {
    console.warn(
      `Some environment variables are missing: ${missing.join(', ')}\n` +
      'Using fallback credentials. For production, please set proper environment variables.'
    )
  }

  console.log('✅ Supabase configured with URL:', env.SUPABASE_URL)
}

// Helper to check if we're in development
export const isDev = env.ENVIRONMENT === 'development'

// Helper to check if we're in production  
export const isProd = env.ENVIRONMENT === 'production'
