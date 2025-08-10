// Database types for Supabase
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // Newsletter subscribers table
      newsletter_subscribers: {
        Row: {
          id: string
          email: string
          subscribed_at: string
          is_active: boolean
          source: string | null
        }
        Insert: {
          id?: string
          email: string
          subscribed_at?: string
          is_active?: boolean
          source?: string | null
        }
        Update: {
          id?: string
          email?: string
          subscribed_at?: string
          is_active?: boolean
          source?: string | null
        }
      }
      // User profiles table
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_plan: 'free' | 'pro' | 'business'
          subscription_status: 'active' | 'inactive' | 'cancelled'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_plan?: 'free' | 'pro' | 'business'
          subscription_status?: 'active' | 'inactive' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_plan?: 'free' | 'pro' | 'business'
          subscription_status?: 'active' | 'inactive' | 'cancelled'
          created_at?: string
          updated_at?: string
        }
      }
      // User content table
      user_content: {
        Row: {
          id: string
          user_id: string
          content_type: 'post' | 'carousel'
          title: string
          content: Json
          status: 'draft' | 'scheduled' | 'published'
          scheduled_for: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          content_type: 'post' | 'carousel'
          title: string
          content: Json
          status?: 'draft' | 'scheduled' | 'published'
          scheduled_for?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          content_type?: 'post' | 'carousel'
          title?: string
          content?: Json
          status?: 'draft' | 'scheduled' | 'published'
          scheduled_for?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      // Analytics table
      analytics: {
        Row: {
          id: string
          user_id: string
          content_id: string | null
          event_type: string
          event_data: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          content_id?: string | null
          event_type: string
          event_data: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          content_id?: string | null
          event_type?: string
          event_data?: Json
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      subscription_plan: 'free' | 'pro' | 'business'
      subscription_status: 'active' | 'inactive' | 'cancelled'
      content_type: 'post' | 'carousel'
      content_status: 'draft' | 'scheduled' | 'published'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

