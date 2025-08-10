import { supabase, handleSupabaseError } from '../lib/supabase'

export interface NewsletterSubscription {
  email: string
  source?: string
}

export const newsletterService = {
  // Subscribe to newsletter
  subscribe: async ({ email, source = 'website' }: NewsletterSubscription) => {
    try {
      // Check if email already exists
      const { data: existing } = await supabase
        .from('newsletter_subscribers')
        .select('email, is_active')
        .eq('email', email)
        .single()

      if (existing) {
        if (existing.is_active) {
          throw new Error('Email is already subscribed to our newsletter')
        } else {
          // Reactivate subscription
          const { data, error } = await supabase
            .from('newsletter_subscribers')
            .update({ is_active: true, subscribed_at: new Date().toISOString() })
            .eq('email', email)
            .select()
            .single()

          if (error) throw error
          return data
        }
      }

      // Create new subscription
      const { data, error } = await supabase
        .from('newsletter_subscribers')
        .insert({
          email,
          source,
          is_active: true,
        })
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Unsubscribe from newsletter
  unsubscribe: async (email: string) => {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscribers')
        .update({ is_active: false })
        .eq('email', email)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Get subscription status
  getSubscriptionStatus: async (email: string) => {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscribers')
        .select('is_active')
        .eq('email', email)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return data?.is_active || false
    } catch (error) {
      handleSupabaseError(error)
    }
  },

  // Get subscriber count (for stats)
  getSubscriberCount: async () => {
    try {
      const { count, error } = await supabase
        .from('newsletter_subscribers')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)

      if (error) throw error
      return count || 0
    } catch (error) {
      handleSupabaseError(error)
    }
  },
}

