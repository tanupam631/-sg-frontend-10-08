import OpenAI from 'openai'
import { env } from './env'

// Initialize OpenAI client
export const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
})

// Content generation types
export interface ContentGenerationOptions {
  topic?: string
  tone?: 'professional' | 'casual' | 'inspiring' | 'educational' | 'conversational'
  length?: 'short' | 'medium' | 'long'
  includeHashtags?: boolean
  includeCallToAction?: boolean
  industry?: string
  targetAudience?: string
}

export interface CarouselSlide {
  title: string
  content: string
  slideNumber: number
}

export interface CarouselGenerationOptions extends ContentGenerationOptions {
  slideCount?: number
  style?: 'tips' | 'story' | 'howto' | 'insights' | 'statistics'
}

// Helper function to handle OpenAI errors
export const handleOpenAIError = (error: any) => {
  console.error('OpenAI error:', error)
  
  if (error?.status === 401) {
    throw new Error('Invalid OpenAI API key. Please check your configuration.')
  } else if (error?.status === 429) {
    throw new Error('OpenAI rate limit exceeded. Please try again later.')
  } else if (error?.status === 500) {
    throw new Error('OpenAI service is temporarily unavailable. Please try again.')
  } else if (error?.message) {
    throw new Error(error.message)
  }
  
  throw new Error('An unexpected error occurred while generating content.')
}

