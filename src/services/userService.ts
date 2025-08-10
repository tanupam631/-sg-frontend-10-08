import { supabase, handleSupabaseError } from '../lib/supabase'
import type { Database } from '../lib/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export const userService = {
  // Get user profile
  getProfile: async (userId: string): Promise<Profile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
      return null
    }
  },

  // Update user profile
  updateProfile: async (userId: string, updates: ProfileUpdate) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Update subscription plan
  updateSubscription: async (
    userId: string, 
    plan: 'free' | 'pro' | 'business',
    status: 'active' | 'inactive' | 'cancelled' = 'active',
    periodEnd?: Date
  ) => {
    try {
      const updates: ProfileUpdate = {
        subscription_plan: plan,
        subscription_status: status,
        updated_at: new Date().toISOString(),
      }

      if (periodEnd) {
        updates.subscription_period_end = periodEnd.toISOString()
      }

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Check subscription status
  checkSubscription: async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('subscription_plan, subscription_status, subscription_period_end')
        .eq('id', userId)
        .single()

      if (error) throw error

      const now = new Date()
      const periodEnd = data.subscription_period_end ? new Date(data.subscription_period_end) : null

      // Check if subscription is expired
      if (periodEnd && periodEnd < now && data.subscription_status === 'active') {
        // Update to inactive if expired
        await supabase
          .from('profiles')
          .update({ subscription_status: 'inactive' })
          .eq('id', userId)

        return {
          ...data,
          subscription_status: 'inactive' as const,
          isExpired: true,
        }
      }

      return {
        ...data,
        isExpired: false,
      }
    } catch (error) {
      handleSupabaseError(error)
      return null
    }
  },

  // Track analytics event
  trackEvent: async (
    userId: string,
    eventType: string,
    eventData?: any,
    contentId?: string
  ) => {
    try {
      const { data, error } = await supabase
        .from('analytics')
        .insert({
          user_id: userId,
          content_id: contentId || null,
          event_type: eventType,
          event_data: eventData || {},
        })
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Get user analytics
  getAnalytics: async (userId: string, limit = 100) => {
    try {
      const { data, error } = await supabase
        .from('analytics')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
      return []
    }
  },
}

