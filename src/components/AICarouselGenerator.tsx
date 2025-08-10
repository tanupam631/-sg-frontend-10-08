import React, { useState } from 'react'
import { 
  ImageIcon, 
  Wand2, 
  Copy, 
  Save, 
  Loader2, 
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Download,
  Edit3
} from 'lucide-react'
import { aiContentService } from '../services/aiContentService'
import { userService } from '../services/userService'
import { useAuth } from '../hooks/useAuth'
import type { CarouselGenerationOptions, CarouselSlide } from '../lib/openai'

export const AICarouselGenerator: React.FC = () => {
  const { user } = useAuth()
  const [options, setOptions] = useState<CarouselGenerationOptions>({
    topic: '',
    tone: 'professional',
    slideCount: 6,
    style: 'tips',
    industry: 'technology',
    targetAudience: 'professionals',
    includeHashtags: true
  })
  
  const [slides, setSlides] = useState<CarouselSlide[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [editingSlide, setEditingSlide] = useState<number | null>(null)

  const handleGenerate = async () => {
    if (!options.topic.trim()) {
      setError('Please enter a topic for your carousel')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const generatedSlides = await aiContentService.generateCarousel(options)
      setSlides(generatedSlides)
      setCurrentSlide(0)
      
      // Track usage
      if (user) {
        await userService.trackEvent(user.id, 'ai_carousel_generated', {
          topic: options.topic,
          style: options.style,
          slideCount: options.slideCount
        })
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate carousel')
    } finally {
      setLoading(false)
    }
  }

  const handleSlideEdit = (slideIndex: number, field: 'title' | 'content', value: string) => {
    setSlides(prev => prev.map((slide, index) => 
      index === slideIndex 
        ? { ...slide, [field]: value }
        : slide
    ))
  }

  const handleCopySlide = async (slide: CarouselSlide) => {
    const text = `${slide.title}\n\n${slide.content}`
    try {
      await navigator.clipboard.writeText(text)
      alert('Slide copied to clipboard!')
    } catch (err) {
      setError('Failed to copy slide content')
    }
  }

  const handleCopyAll = async () => {
    const allContent = slides.map(slide => 
      `Slide ${slide.slideNumber}: ${slide.title}\n${slide.content}`
    ).join('\n\n')
    
    try {
      await navigator.clipboard.writeText(allContent)
      alert('All slides copied to clipboard!')
    } catch (err) {
      setError('Failed to copy carousel content')
    }
  }

  const handleSave = async () => {
    if (!user || !slides.length) return

    try {
      await userService.trackEvent(user.id, 'content_saved', {
        type: 'carousel',
        topic: options.topic,
        slideCount: slides.length
      })
      alert('Carousel saved to your drafts!')
    } catch (err) {
      setError('Failed to save carousel')
    }
  }

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-[#111827] rounded-2xl border border-white/10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] rounded-xl flex items-center justify-center">
          <ImageIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">AI Carousel Generator</h2>
          <p className="text-[#F9FAFB]/70">Create stunning LinkedIn carousels with AI</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Topic Input */}
          <div>
            <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
              Topic or Theme *
            </label>
            <input
              type="text"
              value={options.topic}
              onChange={(e) => setOptions(prev => ({ ...prev, topic: e.target.value }))}
              placeholder="e.g., 10 productivity hacks for remote workers"
              className="w-full px-4 py-3 bg-[#1F2937] border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20"
            />
          </div>

          {/* Style */}
          <div>
            <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
              Carousel Style
            </label>
            <select
              value={options.style}
              onChange={(e) => setOptions(prev => ({ ...prev, style: e.target.value as any }))}
              className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
            >
              <option value="tips">Tips & Advice</option>
              <option value="howto">How-To Guide</option>
              <option value="insights">Key Insights</option>
              <option value="story">Story/Journey</option>
              <option value="statistics">Stats & Facts</option>
            </select>
          </div>

          {/* Slide Count */}
          <div>
            <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
              Number of Slides
            </label>
            <select
              value={options.slideCount}
              onChange={(e) => setOptions(prev => ({ ...prev, slideCount: Number(e.target.value) }))}
              className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
            >
              <option value={5}>5 Slides</option>
              <option value={6}>6 Slides</option>
              <option value={7}>7 Slides</option>
              <option value={8}>8 Slides</option>
              <option value={10}>10 Slides</option>
            </select>
          </div>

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

          {/* Industry & Audience */}
          <div className="space-y-4">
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

            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-2">
                Target Audience
              </label>
              <input
                type="text"
                value={options.targetAudience}
                onChange={(e) => setOptions(prev => ({ ...prev, targetAudience: e.target.value }))}
                placeholder="e.g., Marketing professionals"
                className="w-full px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </div>

          {/* Include Hashtags */}
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={options.includeHashtags}
              onChange={(e) => setOptions(prev => ({ ...prev, includeHashtags: e.target.checked }))}
              className="w-4 h-4 text-[#4F46E5] bg-[#1F2937] border-white/20 rounded focus:ring-[#4F46E5]"
            />
            <span className="text-[#F9FAFB] text-sm">Include hashtags in last slide</span>
          </label>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !options.topic.trim()}
            className="w-full px-6 py-3 bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white font-semibold rounded-xl hover:from-[#6D28D9] hover:to-[#4338CA] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Carousel
              </>
            )}
          </button>
        </div>

        {/* Preview Section */}
        <div className="lg:col-span-2 space-y-6">
          {slides.length > 0 ? (
            <>
              {/* Slide Preview */}
              <div className="relative">
                <div className="bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-1 rounded-2xl">
                  <div className="bg-[#1F2937] rounded-xl p-8 min-h-[400px] flex flex-col justify-center relative">
                    {/* Slide Number */}
                    <div className="absolute top-4 right-4 text-white/60 text-sm">
                      {currentSlide + 1} / {slides.length}
                    </div>

                    {/* Slide Content */}
                    {slides[currentSlide] && (
                      <div className="text-center space-y-6">
                        {editingSlide === currentSlide ? (
                          <div className="space-y-4">
                            <input
                              type="text"
                              value={slides[currentSlide].title}
                              onChange={(e) => handleSlideEdit(currentSlide, 'title', e.target.value)}
                              className="w-full px-4 py-2 bg-[#111827] border border-white/20 rounded-lg text-white text-xl font-bold text-center focus:outline-none focus:border-[#4F46E5]"
                            />
                            <textarea
                              value={slides[currentSlide].content}
                              onChange={(e) => handleSlideEdit(currentSlide, 'content', e.target.value)}
                              rows={6}
                              className="w-full px-4 py-2 bg-[#111827] border border-white/20 rounded-lg text-white text-center focus:outline-none focus:border-[#4F46E5] resize-none"
                            />
                            <button
                              onClick={() => setEditingSlide(null)}
                              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                            >
                              Done Editing
                            </button>
                          </div>
                        ) : (
                          <>
                            <h3 className="text-2xl font-bold text-white leading-tight">
                              {slides[currentSlide].title}
                            </h3>
                            <p className="text-[#F9FAFB]/90 text-lg leading-relaxed whitespace-pre-line">
                              {slides[currentSlide].content}
                            </p>
                            <button
                              onClick={() => setEditingSlide(currentSlide)}
                              className="absolute top-4 left-4 p-2 text-white/60 hover:text-white transition-colors"
                              title="Edit slide"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    )}

                    {/* Navigation Arrows */}
                    {slides.length > 1 && (
                      <>
                        <button
                          onClick={prevSlide}
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={nextSlide}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Slide Dots */}
                {slides.length > 1 && (
                  <div className="flex justify-center mt-4 gap-2">
                    {slides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          index === currentSlide 
                            ? 'bg-[#4F46E5]' 
                            : 'bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleCopySlide(slides[currentSlide])}
                  className="px-4 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy Slide
                </button>
                
                <button
                  onClick={handleCopyAll}
                  className="px-4 py-2 bg-[#1F2937] border border-white/20 text-[#F9FAFB] rounded-lg hover:border-[#4F46E5] transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Copy All
                </button>

                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-2"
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

              {/* Slide List */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white">All Slides</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        index === currentSlide
                          ? 'border-[#4F46E5] bg-[#4F46E5]/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-[#F9FAFB]/60">Slide {slide.slideNumber}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleCopySlide(slide)
                          }}
                          className="text-[#F9FAFB]/60 hover:text-[#F9FAFB] transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                      <h5 className="text-sm font-medium text-white mb-1 line-clamp-1">
                        {slide.title}
                      </h5>
                      <p className="text-xs text-[#F9FAFB]/70 line-clamp-2">
                        {slide.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <ImageIcon className="w-16 h-16 text-[#F9FAFB]/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Carousel Generated</h3>
              <p className="text-[#F9FAFB]/70">
                Enter a topic and click "Generate Carousel" to create your LinkedIn carousel
              </p>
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

export default AICarouselGenerator

