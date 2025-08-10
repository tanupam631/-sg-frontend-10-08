import React, { useState } from 'react'
import { 
  PenTool, 
  ImageIcon, 
  BarChart3, 
  Calendar,
  Filter,
  Search,
  Plus,
  Trash2,
  Edit,
  Share,
  Clock,
  TrendingUp
} from 'lucide-react'
import AIPostGenerator from './AIPostGenerator'
import AICarouselGenerator from './AICarouselGenerator'
import { useAuth } from '../hooks/useAuth'

type ContentType = 'post' | 'carousel'
type ViewMode = 'create' | 'manage' | 'analytics'
type CreateMode = 'post' | 'carousel'

interface ContentItem {
  id: string
  type: ContentType
  title: string
  content: string
  status: 'draft' | 'scheduled' | 'published'
  createdAt: string
  scheduledFor?: string
  engagement?: {
    likes: number
    comments: number
    shares: number
    views: number
  }
}

// Mock data for demonstration
const mockContent: ContentItem[] = [
  {
    id: '1',
    type: 'post',
    title: 'Remote Work Productivity Tips',
    content: 'Working remotely can be challenging, but with the right strategies...',
    status: 'published',
    createdAt: '2024-01-15',
    engagement: { likes: 45, comments: 12, shares: 8, views: 234 }
  },
  {
    id: '2',
    type: 'carousel',
    title: '10 LinkedIn Growth Hacks',
    content: 'Slide 1: Hook your audience...',
    status: 'draft',
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    type: 'post',
    title: 'AI in Marketing Trends',
    content: 'Artificial Intelligence is revolutionizing how we approach marketing...',
    status: 'scheduled',
    createdAt: '2024-01-13',
    scheduledFor: '2024-01-20'
  }
]

export const ContentDashboard: React.FC = () => {
  const { user } = useAuth()
  const [viewMode, setViewMode] = useState<ViewMode>('create')
  const [createMode, setCreateMode] = useState<CreateMode>('post')
  const [content, setContent] = useState<ContentItem[]>(mockContent)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <div className="bg-[#111827] rounded-2xl border border-white/10 p-12">
          <h2 className="text-2xl font-bold text-white mb-4">Sign In Required</h2>
          <p className="text-[#F9FAFB]/70 mb-6">
            Please sign in to access the AI Content Creator
          </p>
        </div>
      </div>
    )
  }

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus
    const matchesType = filterType === 'all' || item.type === filterType
    
    return matchesSearch && matchesStatus && matchesType
  })

  const stats = {
    total: content.length,
    published: content.filter(item => item.status === 'published').length,
    drafts: content.filter(item => item.status === 'draft').length,
    scheduled: content.filter(item => item.status === 'scheduled').length,
    totalEngagement: content.reduce((sum, item) => 
      sum + (item.engagement ? item.engagement.likes + item.engagement.comments + item.engagement.shares : 0), 0
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI Content Studio</h1>
          <p className="text-[#F9FAFB]/70">Create, manage, and analyze your LinkedIn content</p>
        </div>

        {/* View Mode Tabs */}
        <div className="flex bg-[#1F2937] rounded-xl p-1">
          <button
            onClick={() => setViewMode('create')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'create'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#F9FAFB]/70 hover:text-white'
            }`}
          >
            Create
          </button>
          <button
            onClick={() => setViewMode('manage')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'manage'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#F9FAFB]/70 hover:text-white'
            }`}
          >
            Manage
          </button>
          <button
            onClick={() => setViewMode('analytics')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'analytics'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#F9FAFB]/70 hover:text-white'
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Create Mode */}
      {viewMode === 'create' && (
        <div className="space-y-6">
          {/* Create Mode Selector */}
          <div className="flex justify-center">
            <div className="flex bg-[#1F2937] rounded-xl p-1">
              <button
                onClick={() => setCreateMode('post')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  createMode === 'post'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#F9FAFB]/70 hover:text-white'
                }`}
              >
                <PenTool className="w-4 h-4" />
                AI Post Generator
              </button>
              <button
                onClick={() => setCreateMode('carousel')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  createMode === 'carousel'
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#F9FAFB]/70 hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                AI Carousel Generator
              </button>
            </div>
          </div>

          {/* Content Creator */}
          {createMode === 'post' ? <AIPostGenerator /> : <AICarouselGenerator />}
        </div>
      )}

      {/* Manage Mode */}
      {viewMode === 'manage' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-[#F9FAFB]/40" />
                <input
                  type="text"
                  placeholder="Search content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-3">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
                >
                  <option value="all">All Status</option>
                  <option value="draft">Drafts</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 bg-[#1F2937] border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#4F46E5]"
                >
                  <option value="all">All Types</option>
                  <option value="post">Posts</option>
                  <option value="carousel">Carousels</option>
                </select>
              </div>
            </div>
          </div>

          {/* Content List */}
          <div className="grid gap-4">
            {filteredContent.map((item) => (
              <div key={item.id} className="bg-[#111827] rounded-xl border border-white/10 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {item.type === 'post' ? (
                        <PenTool className="w-5 h-5 text-[#4F46E5]" />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-[#7C3AED]" />
                      )}
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.status === 'published' ? 'bg-green-500/20 text-green-400' :
                        item.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    
                    <p className="text-[#F9FAFB]/70 mb-3 line-clamp-2">{item.content}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-[#F9FAFB]/60">
                      <span>Created: {new Date(item.createdAt).toLocaleDateString()}</span>
                      {item.scheduledFor && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Scheduled: {new Date(item.scheduledFor).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    {/* Engagement Stats */}
                    {item.engagement && (
                      <div className="flex items-center gap-6 mt-3 text-sm">
                        <span className="text-[#F9FAFB]/60">
                          👁️ {item.engagement.views} views
                        </span>
                        <span className="text-[#F9FAFB]/60">
                          ❤️ {item.engagement.likes} likes
                        </span>
                        <span className="text-[#F9FAFB]/60">
                          💬 {item.engagement.comments} comments
                        </span>
                        <span className="text-[#F9FAFB]/60">
                          🔄 {item.engagement.shares} shares
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    <button className="p-2 text-[#F9FAFB]/60 hover:text-[#4F46E5] transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-[#F9FAFB]/60 hover:text-green-400 transition-colors">
                      <Share className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-[#F9FAFB]/60 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredContent.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#F9FAFB]/60">No content found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Analytics Mode */}
      {viewMode === 'analytics' && (
        <div className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4F46E5]/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-[#4F46E5]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.total}</p>
                  <p className="text-[#F9FAFB]/60 text-sm">Total Content</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.published}</p>
                  <p className="text-[#F9FAFB]/60 text-sm">Published</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Edit className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.drafts}</p>
                  <p className="text-[#F9FAFB]/60 text-sm">Drafts</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.scheduled}</p>
                  <p className="text-[#F9FAFB]/60 text-sm">Scheduled</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.totalEngagement}</p>
                  <p className="text-[#F9FAFB]/60 text-sm">Total Engagement</p>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Content Performance</h3>
            <div className="h-64 bg-[#1F2937] rounded-lg flex items-center justify-center">
              <p className="text-[#F9FAFB]/60">Performance charts coming soon...</p>
            </div>
          </div>

          {/* Top Performing Content */}
          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Top Performing Content</h3>
            <div className="space-y-3">
              {content
                .filter(item => item.engagement)
                .sort((a, b) => {
                  const aTotal = a.engagement ? a.engagement.likes + a.engagement.comments + a.engagement.shares : 0
                  const bTotal = b.engagement ? b.engagement.likes + b.engagement.comments + b.engagement.shares : 0
                  return bTotal - aTotal
                })
                .slice(0, 3)
                .map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-[#1F2937] rounded-lg">
                    <div className="flex items-center gap-3">
                      {item.type === 'post' ? (
                        <PenTool className="w-4 h-4 text-[#4F46E5]" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-[#7C3AED]" />
                      )}
                      <span className="text-white font-medium">{item.title}</span>
                    </div>
                    <div className="text-[#F9FAFB]/60 text-sm">
                      {item.engagement && (
                        <>
                          {item.engagement.likes + item.engagement.comments + item.engagement.shares} total engagement
                        </>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentDashboard

