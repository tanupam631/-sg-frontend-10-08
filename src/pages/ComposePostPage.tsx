import React, { useState, useEffect, useCallback } from 'react'
import { 
  ArrowLeft, 
  Sparkles, 
  Eye, 
  MessageSquare, 
  Save, 
  Send,
  Loader2
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import ScoreAnalysisPanel from '../components/ScoreAnalysisPanel'

interface AnalysisResult {
  overallScore: number
  overallFeedback: string
  suggestions: Array<{
    criterion: string
    isMet: boolean
    feedback: string
  }>
}

// Local storage keys
const STORAGE_KEYS = {
  COMPOSE_CONTENT: 'compose_post_content',
  COMPOSE_ANALYSIS: 'compose_post_analysis',
  COMPOSE_ERROR: 'compose_post_error'
} as const

export const ComposePostPage: React.FC = () => {
  const location = useLocation()
  
  // Initialize state from localStorage or defaults
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPOSE_CONTENT)
    return saved || ''
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [isFixing, setIsFixing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPOSE_ANALYSIS)
    return saved ? JSON.parse(saved) : null
  })
  
  const [error, setError] = useState<string | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPOSE_ERROR)
    return saved || null
  })

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPOSE_CONTENT, content)
  }, [content])

  useEffect(() => {
    if (analysisResult) {
      localStorage.setItem(STORAGE_KEYS.COMPOSE_ANALYSIS, JSON.stringify(analysisResult))
    } else {
      localStorage.removeItem(STORAGE_KEYS.COMPOSE_ANALYSIS)
    }
  }, [analysisResult])

  useEffect(() => {
    if (error) {
      localStorage.setItem(STORAGE_KEYS.COMPOSE_ERROR, error)
    } else {
      localStorage.removeItem(STORAGE_KEYS.COMPOSE_ERROR)
    }
  }, [error])

  // Clear analysis when content changes (prevents stale state)
  useEffect(() => {
    if (analysisResult) {
      console.log('Content changed, clearing analysis result to prevent stale state')
      setAnalysisResult(null)
    }
  }, [content])

  // Cleanup localStorage on unmount (optional - you might want to keep drafts)
  useEffect(() => {
    return () => {
      // Uncomment the next line if you want to clear localStorage when leaving the page
      // localStorage.removeItem(STORAGE_KEYS.COMPOSE_CONTENT)
    }
  }, [])

  // Handle content change with debouncing for better performance
  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value
    setContent(newContent)
    
    // Clear any existing errors when user starts typing
    if (error) {
      setError(null)
    }
  }, [error])

  const handleCheckScore = async () => {
    console.log('handleCheckScore called with content length:', content.length)
    console.log('Content preview:', content.substring(0, 100) + '...')
    
    if (!content.trim()) {
      setError('Please write some content before checking the score.')
      return
    }

    setIsLoading(true)
    setAnalysisResult(null)
    setError(null)

    try {
      const response = await fetch('http://localhost:3001/api/posts/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('API Error Response:', errorText)
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      setAnalysisResult(data)
    } catch (err) {
      console.error('Error analyzing post:', err)
      if (err instanceof Error) {
        if (err.message.includes('Failed to fetch')) {
          setError('Unable to connect to analysis service. Please make sure the API server is running.')
        } else {
          setError(`Analysis failed: ${err.message}`)
        }
      } else {
        setError('Failed to analyze post. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleFixIssue = async (criterionName: string) => {
    console.log('handleFixIssue called for criterion:', criterionName)
    console.log('Current content length before fix:', content.length)
    
    if (!content.trim()) {
      setError('No content to fix.')
      return
    }

    setIsFixing(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:3001/api/posts/fix', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          content,
          issueToFix: criterionName 
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Fix API Error Response:', errorText)
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.rewrittenPost) {
        console.log('Received rewritten post, updating content state')
        console.log('New content length:', data.rewrittenPost.length)
        
        // Update the content state - this will trigger the useEffect to clear analysis
        setContent(data.rewrittenPost)
        
        // Clear the analysis result since the content has changed
        setAnalysisResult(null)
        
        // Show success message
        setError(null)
        
        // Optional: Auto-trigger score check after a brief delay
        setTimeout(() => {
          if (data.rewrittenPost.trim()) {
            console.log('Auto-triggering score check after fix')
            handleCheckScore()
          }
        }, 500)
      } else {
        throw new Error('No rewritten post received from API')
      }
    } catch (err) {
      console.error('Error fixing post:', err)
      if (err instanceof Error) {
        if (err.message.includes('Failed to fetch')) {
          setError('Unable to connect to fix service. Please make sure the API server is running.')
        } else {
          setError(`Fix failed: ${err.message}`)
        }
      } else {
        setError('Failed to fix post. Please try again.')
      }
    } finally {
      setIsFixing(false)
    }
  }

  const handleSaveDraft = () => {
    // Save to localStorage (already happening automatically)
    // TODO: Implement save to database
    console.log('Save draft:', content)
  }

  const handlePublish = () => {
    // TODO: Implement publish to LinkedIn
    console.log('Publish post:', content)
  }

  const characterCount = content.length
  const maxCharacters = 3000 // LinkedIn post limit

  return (
    <div className="flex-1 bg-[#040715]">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111827] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link 
              to="/dashboard"
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-[#F9FAFB]/70 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-white">Compose Post</h1>
              <p className="text-sm text-[#F9FAFB]/60">Create engaging LinkedIn content with AI assistance</p>
            </div>
          </div>
          
          {/* Top Toolbar */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleCheckScore}
              disabled={isLoading || !content.trim()}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-medium rounded-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{isLoading ? 'Analyzing...' : 'Check Score'}</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 border border-white/20 text-[#F9FAFB] rounded-lg hover:bg-white/10 transition-colors">
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 border border-white/20 text-[#F9FAFB] rounded-lg hover:bg-white/10 transition-colors">
              <MessageSquare className="w-4 h-4" />
              <span>Feedback</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 h-[calc(100vh-80px)]">
        {/* Editor Section */}
        <div className="flex-1 flex flex-col">
          {/* Error Message */}
          {error && (
            <div className="mx-6 mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Text Editor */}
          <div className="flex-1 p-6">
            <div className="h-full bg-[#111827] rounded-xl border border-white/10 overflow-hidden">
              <textarea
                value={content}
                onChange={handleContentChange}
                placeholder="What would you like to share with your LinkedIn network today? Share insights, experiences, or ask a thought-provoking question..."
                className="w-full h-full p-6 bg-transparent text-white placeholder-[#F9FAFB]/40 border-none outline-none resize-none text-lg leading-relaxed"
                maxLength={maxCharacters}
              />
            </div>
            
            {/* Character Count */}
            <div className="flex justify-between items-center mt-4">
              <div className="text-sm text-[#F9FAFB]/60">
                {characterCount > 0 && (
                  <span className={characterCount > maxCharacters * 0.9 ? 'text-amber-400' : ''}>
                    {characterCount.toLocaleString()} / {maxCharacters.toLocaleString()} characters
                  </span>
                )}
              </div>
              
              {/* Bottom Actions */}
              <div className="flex items-center space-x-3">
                <button 
                  onClick={handleSaveDraft}
                  className="flex items-center space-x-2 px-4 py-2 border border-white/20 text-[#F9FAFB] rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Draft</span>
                </button>
                
                <button 
                  onClick={handlePublish}
                  disabled={!content.trim()}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span>Publish</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Panel */}
        {(analysisResult || isLoading) && (
          <div className="w-96 border-l border-white/10">
            <ScoreAnalysisPanel 
              analysisResult={analysisResult}
              isLoading={isLoading}
              onFixIssue={handleFixIssue}
              isFixing={isFixing}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default ComposePostPage
