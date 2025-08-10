import { openai, handleOpenAIError } from '../lib/openai'
import type { 
  ContentGenerationOptions, 
  CarouselGenerationOptions, 
  CarouselSlide 
} from '../lib/openai'

export const aiContentService = {
  // Generate LinkedIn post content
  generatePost: async (options: ContentGenerationOptions): Promise<string> => {
    try {
      const {
        topic = 'professional development',
        tone = 'professional',
        length = 'medium',
        includeHashtags = true,
        includeCallToAction = true,
        industry = 'technology',
        targetAudience = 'professionals'
      } = options

      const lengthGuide = {
        short: '1-2 sentences, under 100 characters',
        medium: '2-4 sentences, 100-300 characters',
        long: '4-6 sentences, 300-500 characters'
      }

      const prompt = `Create a compelling LinkedIn post about "${topic}" with the following requirements:

TONE: ${tone}
LENGTH: ${lengthGuide[length]}
INDUSTRY: ${industry}
TARGET AUDIENCE: ${targetAudience}

Guidelines:
- Write in a ${tone} tone that resonates with ${targetAudience}
- Make it engaging and valuable for LinkedIn audience
- Use line breaks for better readability
- Include personal insights or actionable advice
${includeCallToAction ? '- End with a clear call-to-action that encourages engagement' : ''}
${includeHashtags ? '- Include 3-5 relevant hashtags at the end' : '- Do not include hashtags'}

The post should be authentic, valuable, and encourage professional discussion.`

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert LinkedIn content creator who writes engaging, professional posts that drive high engagement. You understand LinkedIn algorithms and what content performs well.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      return response.choices[0]?.message?.content || 'Unable to generate content'
    } catch (error) {
      handleOpenAIError(error)
      throw error
    }
  },

  // Generate LinkedIn carousel content
  generateCarousel: async (options: CarouselGenerationOptions): Promise<CarouselSlide[]> => {
    try {
      const {
        topic = 'professional tips',
        tone = 'professional',
        slideCount = 6,
        style = 'tips',
        industry = 'technology',
        targetAudience = 'professionals',
        includeHashtags = true
      } = options

      const stylePrompts = {
        tips: `${slideCount} actionable tips about "${topic}"`,
        story: `a compelling story about "${topic}" broken into ${slideCount} parts`,
        howto: `a step-by-step how-to guide about "${topic}" in ${slideCount} steps`,
        insights: `${slideCount} key insights about "${topic}"`,
        statistics: `${slideCount} important statistics and facts about "${topic}"`
      }

      const prompt = `Create a LinkedIn carousel with ${stylePrompts[style]} for ${targetAudience} in the ${industry} industry.

Requirements:
- EXACTLY ${slideCount} slides
- Each slide should have a compelling title (max 60 characters)
- Each slide should have engaging content (max 200 characters)
- Use a ${tone} tone
- Make each slide valuable and actionable
- Ensure logical flow between slides
- First slide should be an attention-grabbing hook
- Last slide should include a call-to-action
${includeHashtags ? '- Include relevant hashtags in the last slide' : ''}

Return the response in this exact JSON format:
{
  "slides": [
    {
      "slideNumber": 1,
      "title": "Slide Title",
      "content": "Slide content goes here"
    }
  ]
}`

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert LinkedIn carousel creator. You understand what makes carousels go viral and how to structure content for maximum engagement. Always return valid JSON format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      })

      const content = response.choices[0]?.message?.content
      if (!content) throw new Error('No content generated')

      // Parse JSON response
      const parsed = JSON.parse(content)
      return parsed.slides || []
    } catch (error) {
      handleOpenAIError(error)
      throw error
    }
  },

  // Generate content ideas/topics
  generateTopicIdeas: async (industry: string, count: number = 10): Promise<string[]> => {
    try {
      const prompt = `Generate ${count} trending and engaging LinkedIn content topic ideas for the ${industry} industry.

Requirements:
- Topics should be relevant and timely
- Focus on topics that drive engagement
- Include a mix of educational, inspirational, and industry-specific topics
- Make them specific enough to write detailed content about
- Avoid generic or overused topics

Return only the topic titles, one per line, without numbers or bullets.`

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a LinkedIn content strategist who knows what topics perform well and drive engagement in various industries.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.8,
      })

      const content = response.choices[0]?.message?.content
      if (!content) return []

      return content.split('\n').filter(line => line.trim().length > 0)
    } catch (error) {
      handleOpenAIError(error)
      throw error
    }
  },

  // Improve existing content
  improveContent: async (content: string, improvementType: 'engagement' | 'clarity' | 'professionalism'): Promise<string> => {
    try {
      const improvementPrompts = {
        engagement: 'Make this content more engaging and likely to drive comments, likes, and shares',
        clarity: 'Make this content clearer, more concise, and easier to understand',
        professionalism: 'Make this content more professional and suitable for a business audience'
      }

      const prompt = `${improvementPrompts[improvementType]}:

Original content:
"${content}"

Requirements:
- Maintain the core message and intent
- Keep it appropriate for LinkedIn
- Preserve any important details or facts
- Make it flow naturally
- Maintain similar length unless improvement requires change

Return only the improved content, no explanations.`

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert content editor who specializes in LinkedIn content optimization.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.5,
      })

      return response.choices[0]?.message?.content || content
    } catch (error) {
      handleOpenAIError(error)
      throw error
    }
  },

  // Generate hashtags for content
  generateHashtags: async (content: string, count: number = 5): Promise<string[]> => {
    try {
      const prompt = `Analyze this LinkedIn content and generate ${count} relevant, high-performing hashtags:

"${content}"

Requirements:
- Mix of popular and niche hashtags
- Relevant to the content topic
- Include industry-specific tags
- Use proper hashtag format (#hashtag)
- Avoid overly generic hashtags
- Focus on hashtags that drive reach and engagement

Return only the hashtags, one per line.`

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a LinkedIn hashtag expert who knows which hashtags perform best for different types of content and industries.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 200,
        temperature: 0.6,
      })

      const hashtagContent = response.choices[0]?.message?.content
      if (!hashtagContent) return []

      return hashtagContent
        .split('\n')
        .filter(line => line.trim().startsWith('#'))
        .map(tag => tag.trim())
    } catch (error) {
      handleOpenAIError(error)
      throw error
    }
  }
}

