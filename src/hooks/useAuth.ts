import { useState, useEffect, useCallback } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'

export interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
}

export const useAuth = () => {
  const navigate = useNavigate()
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
  })

  // Enhanced authentication check function
  const checkAuthStatus = useCallback(async (): Promise<{ user: User | null; session: Session | null }> => {
    try {
      console.log('[useAuth] Checking authentication status...');
      
      // Get current session
      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error) {
        console.error('[useAuth] Error getting session:', error)
        return { user: null, session: null }
      }
      
      console.log('[useAuth] Session check result:', { 
        hasSession: !!session, 
        hasUser: !!session?.user,
        error: !!error 
      });
      
      return { user: session?.user ?? null, session }
    } catch (error) {
      console.error('[useAuth] Unexpected error during auth check:', error)
      return { user: null, session: null }
    }
  }, [])

  useEffect(() => {
    console.log('[useAuth] Starting authentication initialization');
    
    // Get initial session
    const getInitialSession = async () => {
      const { user, session } = await checkAuthStatus()
      
      setState({
        user,
        session,
        loading: false,
      })
      
      console.log('[useAuth] Initial auth state set, loading: false');
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('[useAuth] Auth state change event:', event, { 
          hasSession: !!session, 
          hasUser: !!session?.user 
        });
        
        setState({
          user: session?.user ?? null,
          session,
          loading: false,
        })

        // Handle post-authentication actions
        if (String(event) === 'SIGNED_IN' && session?.user) {
          console.log('[useAuth] User signed in, redirecting to dashboard');
          // Redirect to dashboard after successful login
          navigate('/dashboard')
        }

        // Create user profile on sign up
        if (String(event) === 'SIGNED_UP' && session?.user) {
          console.log('[useAuth] User signed up, creating profile');
          await createUserProfile(session.user)
        }

        // Handle sign out
        if (String(event) === 'SIGNED_OUT') {
          console.log('[useAuth] User signed out, redirecting to home');
          // Redirect to home page after logout
          navigate('/')
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [navigate, checkAuthStatus])

  const signUp = async (email: string, password: string, fullName?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    return { data, error }
  }

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  const signInWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    })
    return { data, error }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      // Clear any additional local storage items if needed
      localStorage.removeItem('supabase.auth.token')
      
      return { error: null }
    } catch (error: any) {
      console.error('Sign out error:', error)
      return { error }
    }
  }

  const resetPassword = async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    return { data, error }
  }

  return {
    ...state,
    checkAuthStatus,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    resetPassword,
  }
}

// Helper function to create user profile
const createUserProfile = async (user: User) => {
  try {
    const { error } = await supabase
      .from('profiles')
      .insert({
        id: user.id,
        email: user.email!,
        full_name: user.user_metadata.full_name || null,
        avatar_url: user.user_metadata.avatar_url || null,
        subscription_plan: 'free',
        subscription_status: 'active',
      })

    if (error) {
      console.error('Error creating user profile:', error)
    }
  } catch (error) {
    console.error('Error creating user profile:', error)
  }
}
