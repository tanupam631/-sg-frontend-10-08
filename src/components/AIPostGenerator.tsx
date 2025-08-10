import React, { useState } from 'react'
import { 
  PenTool, 
  Wand2, 
  Copy, 
  RefreshCw, 
  Save, 
  Loader2, 
  Lightbulb,
  TrendingUp,
  Target,
  Hash
} from 'lucide-react'
import { aiContentService } from '../services/aiContentService'
import { userService } from '../services/userService'
import { useAuth } from '../hooks/useAuth'
import type { ContentGenerationOptions } from '../lib/openai'

export const AIPostGenerator: React.FC = () => {
  const { user } = useAuth()
  const [options, setOptions] = useState<ContentGenerationOptions>({
    topic: '',
    tone: 'professional',
    length: 'medium',
    includeHashtags: true,
    includeCallToAction: true,
    industry: 'technology',
    targetAudience: 'professionals'
  })
  
  const [generatedContent, setGeneratedContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [topicIdeas, setTopicIdeas] = useState<string[]>([])
  const [loadingIdeas, setLoadingIdeas] = useState(false)

  const handleGenerate = async () => {
    if (!options.topic.trim()) {
      setError('Please enter a topic for your post')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const content = await aiContentService.generatePost(options)
      setGeneratedContent(content)
      
      // Track usage
      if (user) {
        await userService.trackEvent(user.id, 'ai_post_generated', {
          topic: options.topic,
          tone: options.tone,
          length: options.length
        })
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate content')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      setError('Failed to copy content')
    }
  }

  const handleSave = async () => {
    if (!user || !generatedContent) return

    try {
      // You can extend this to save to your content management system
      await userService.trackEvent(user.id, 'content_saved', {
        type: 'post',
        topic: options.topic
      })
      alert('Post saved to your drafts!')
    } catch (err) {
      setError('Failed to save content')
    }
  }

  const handleImprove = async (type: 'engagement' | 'clarity' | 'professionalism') => {
    if (!generatedContent) return

    setLoading(true)
    try {
      const improved = await aiContentService.improveContent(generatedContent, type)
      setGeneratedContent(improved)
    } catch (err: any) {
      setError(err.message || 'Failed to improve content')
    } finally {
      setLoading(false)
    }
  }

  const generateTopicIdeas = async () => {
    setLoadingIdeas(true)
    try {
      const ideas = await aiContentService.generateTopicIdeas(options.industry || 'technology', 8)
      setTopicIdeas(ideas)
    } catch (err) {
      setError('Failed to generate topic ideas')
    } finally {
      setLoadingIdeas(false)
    }
  }

  const selectTopicIdea = (idea: string) => {
    setOptions(prev => ({ ...prev, topic: idea }))
    setTopicIdeas([])
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-[#111827] rounded-2xl border border-white/10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center">
          <PenTool className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">AI Post Generator</h2>
          <p className="text-[#F9FAFB]/70">Create engaging LinkedIn posts with AI</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Topic Input */}
          <div>
            <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
              Topic or Idea *
            </label>
            <div className="relative">
              <input
                type="text"
                value={options.topic}
                onChange={(e) => setOptions(prev => ({ ...prev, topic: e.target.value }))}
                placeholder="e.g., Remote work productivity tips"
                className="w-full px-4 py-3 bg-[#1F2937] border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
              />
              <button
                onClick={generateTopicIdeas}
                disabled={loadingIdeas}
                className="absolute right-3 top-3 p-1 text-[#4F46E5] hover:text-[#7C3AED] transition-colors"
                title="Get topic ideas"
              >
                {loadingIdeas ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Lightbulb className="w-5 h-5" />
                )}
              </button>
            </div>
            
            {/* Topic Ideas */}
            {topicIdeas.length > 0 && (
              <div className="mt-3 p-4 bg-[#1F2937] rounded-lg border border-white/10">
                <p className="text-sm text-[#F9FAFB]/70 mb-2">💡 Topic Ideas:</p>
                <div className="space-y-2">
                  {topicIdeas.map((idea, index) => (
                    <button
                      key={index}
                      onClick={() => selectTopicIdea(idea)}
                      className="block w-full text-left text-sm text-[#F9FAFB] hover:text-[#4F46E5] transition-colors p-2 hover:bg-white/5 rounded"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Tone */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
                Tone
              </label>
              <select
                value={options.tone}
                onChange={(e) => setOptions(prev => ({ ...prev, tone: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
              >
                <option value="professional">Professional</option>
                <option value="casual">Casual</option>
                <option value="inspiring">Inspiring</option>
                <option value="educational">Educational</option>
                <option value="conversational">Conversational</option>
              </select>
            </div>

            {/* Length */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
                Length
              </label>
              <select
                value={options.length}
                onChange={(e) => setOptions(prev => ({ ...prev, length: e.target.value as any }))}
                className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
              >
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
              </select>
            </div>

            {/* Industry */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
                Industry
              </label>
              <input
                type="text"
                value={options.industry}
                onChange={(e) => setOptions(prev => ({ ...prev, industry: e.target.value }))}
                placeholder="e.g., Technology"
                className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
                Target Audience
              </label>
              <input
                type="text"
                value={options.targetAudience}
                onChange={(e) => setOptions(prev => ({ ...prev, targetAudience: e.target.value }))}
                placeholder="e.g., Software developers"
                className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={options.includeHashtags}
                onChange={(e) => setOptions(prev => ({ ...prev, includeHashtags: e.target.checked }))}
                className="w-4 h-4 text-[#4F46E5] bg-[#1F2937] border-white/20 rounded focus:ring-[#4F46E5]"
              />
              <span className="text-[#F9FAFB] text-sm">Include hashtags</span>
            </label>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={options.includeCallToAction}
                onChange={(e) => setOptions(prev => ({ ...prev, includeCallToAction: e.target.checked }))}
                className="w-4 h-4 text-[#4F46E5] bg-[#1F2937] border-white/20 rounded focus:ring-[#4F46E5]"
              />
              <span className="text-[#F9FAFB] text-sm">Include call-to-action</span>
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !options.topic.trim()}
            className="w-full px-6 py-3 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Post
              </>
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
          {/* Generated Content */}
          <div>
            <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
              Generated Content
            </label>
            <div className="relative">
              <textarea
                value={generatedContent}
                onChange={(e) => setGeneratedContent(e.target.value)}
                placeholder="Your AI-generated post will appear here..."
                rows={12}
                className="w-full px-4 py-3 bg-[#1F2937] border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 resize-none"
              />
              {generatedContent && (
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="p-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-lg transition-colors"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <div className="w-4 h-4 text-green-400">✓</div>
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Improvement Buttons */}
          {generatedContent && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#F9FAFB]">Improve Content:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleImprove('engagement')}
                  disabled={loading}
                  className="px-3 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors text-sm flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  More Engaging
                </button>
                <button
                  onClick={() => handleImprove('clarity')}
                  disabled={loading}
                  className="px-3 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors text-sm flex items-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  More Clear
                </button>
                <button
                  onClick={() => handleImprove('professionalism')}
                  disabled={loading}
                  className="px-3 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors text-sm flex items-center gap-2"
                >
                  <Hash className="w-4 h-4" />
                  More Professional
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {generatedContent && (
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="px-4 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate
              </button>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIPostGenerator

