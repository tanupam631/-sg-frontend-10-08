import React from 'react'
import { 
  CheckCircle, 
  XCircle, 
  Sparkles, 
  Loader2,
  TrendingUp,
  AlertCircle
} from 'lucide-react'

interface AnalysisResult {
  overallScore: number
  overallFeedback: string
  suggestions: Array<{
    criterion: string
    isMet: boolean
    feedback: string
  }>
}

interface ScoreAnalysisPanelProps {
  analysisResult: AnalysisResult | null
  isLoading: boolean
  onFixIssue?: (criterionName: string) => void
  isFixing?: boolean
}

export const ScoreAnalysisPanel: React.FC<ScoreAnalysisPanelProps> = ({
  analysisResult,
  isLoading,
  onFixIssue,
  isFixing = false
}) => {
  // Helper function to get score color
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-400'
    if (score >= 6) return 'text-yellow-400'
    return 'text-red-400'
  }

  // Helper function to get progress bar color
  const getProgressColor = (score: number) => {
    if (score >= 8) return 'from-green-500 to-green-400'
    if (score >= 6) return 'from-yellow-500 to-yellow-400'
    return 'from-red-500 to-red-400'
  }

  // Helper function to get criterion icon
  const getCriterionIcon = (isMet: boolean) => {
    return isMet ? (
      <CheckCircle className="w-5 h-5 text-green-400" />
    ) : (
      <XCircle className="w-5 h-5 text-red-400" />
    )
  }

  if (isLoading) {
    return (
      <div className="h-full bg-[#111827] p-6 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-full flex items-center justify-center mb-4">
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Analyzing Your Post</h3>
          <p className="text-sm text-[#F9FAFB]/60 text-center">
            Our AI is evaluating your content across multiple criteria to provide detailed feedback.
          </p>
          <div className="mt-6 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-[#4F46E5] rounded-full animate-pulse"></div>
              <span className="text-sm text-[#F9FAFB]/60">Checking completeness...</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-[#4F46E5] rounded-full animate-pulse animation-delay-200"></div>
              <span className="text-sm text-[#F9FAFB]/60">Analyzing clarity...</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-[#4F46E5] rounded-full animate-pulse animation-delay-400"></div>
              <span className="text-sm text-[#F9FAFB]/60">Evaluating engagement...</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!analysisResult) {
    return null
  }

  const { overallScore, overallFeedback, suggestions } = analysisResult

  return (
    <div className="h-full bg-[#111827] flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Content Score</h3>
            <p className="text-sm text-[#F9FAFB]/60">AI-powered analysis</p>
          </div>
        </div>

        {/* Overall Score */}
        <div className="text-center mb-4">
          <div className={`text-4xl font-bold mb-2 ${getScoreColor(overallScore)}`}>
            {overallScore}/10
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-[#1F2937] rounded-full h-3 mb-3">
            <div 
              className={`h-3 rounded-full bg-gradient-to-r ${getProgressColor(overallScore)} transition-all duration-1000 ease-out`}
              style={{ width: `${(overallScore / 10) * 100}%` }}
            ></div>
          </div>
          
          <p className="text-sm text-[#F9FAFB]/70">{overallFeedback}</p>
        </div>

        {/* Score Interpretation */}
        <div className="bg-[#1F2937] rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#4F46E5]" />
            <span className="text-sm font-medium text-white">Score Breakdown</span>
          </div>
          <div className="text-xs text-[#F9FAFB]/60 space-y-1">
            <div className="flex justify-between">
              <span>Excellent (8-10)</span>
              <span className="text-green-400">Ready to publish</span>
            </div>
            <div className="flex justify-between">
              <span>Good (6-7)</span>
              <span className="text-yellow-400">Minor improvements</span>
            </div>
            <div className="flex justify-between">
              <span>Needs Work (1-5)</span>
              <span className="text-red-400">Major revisions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Feedback */}
      <div className="flex-1 overflow-y-auto p-6">
        <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
          Detailed Analysis
        </h4>
        
        <div className="space-y-4">
          {suggestions.map((suggestion, index) => (
            <div 
              key={index}
              className="bg-[#1F2937] rounded-lg p-4 border border-white/5"
            >
              <div className="flex items-start space-x-3 mb-3">
                {getCriterionIcon(suggestion.isMet)}
                <div className="flex-1">
                  <h5 className="text-sm font-medium text-white mb-1">
                    {suggestion.criterion}
                  </h5>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      suggestion.isMet 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {suggestion.isMet ? 'Meets criteria' : 'Needs improvement'}
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-[#F9FAFB]/70 leading-relaxed ml-8 mb-3">
                {suggestion.feedback}
              </p>
              
              {/* Fix with AI button for unmet criteria */}
              {!suggestion.isMet && onFixIssue && (
                <div className="ml-8">
                  <button
                    onClick={() => onFixIssue(suggestion.criterion)}
                    disabled={isFixing}
                    className="inline-flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-medium rounded-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isFixing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Fixing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Fix with AI ✨</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-6 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-4 h-4 text-[#4F46E5]" />
            <span className="text-sm font-medium text-white">Pro Tip</span>
          </div>
          <p className="text-xs text-[#F9FAFB]/70">
            Consider implementing the suggested improvements and running the analysis again to see your score improve. 
            High-scoring posts typically perform better on LinkedIn!
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-white/10">
        <button 
          onClick={() => window.location.reload()}
          className="w-full px-4 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-medium rounded-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200"
        >
          Run Analysis Again
        </button>
      </div>
    </div>
  )
}

export default ScoreAnalysisPanel
