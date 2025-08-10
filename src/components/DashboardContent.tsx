import React from 'react'
import { Plus, Wand2, CalendarDays, Flame } from 'lucide-react'
import QuickActionCard from './QuickActionCard'
import PerformanceSnapshot from './PerformanceSnapshot'
import CreatorHubAcademy from './CreatorHubAcademy'
import { useAuth } from '../hooks/useAuth'

interface DashboardContentProps {
  userName?: string
  linkedinUser?: any
}

export const DashboardContent: React.FC<DashboardContentProps> = ({ 
  userName,
  linkedinUser
}) => {
  const { user } = useAuth()
  
  // Get real user name or use prop or fallback
  const getDisplayName = () => {
    if (userName) return userName
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name.split(' ')[0]
    }
    if (user?.email) {
      return user.email.split('@')[0]
    }
    return 'Creator'
  }

  const displayName = getDisplayName()
  const quickActions = [
    {
      title: "Spark an Idea",
      subtitle: "Use AI to generate new content ideas tailored to your audience and industry.",
      actionText: "GO TO CONTENT SPARK",
      icon: Wand2,
      gradient: "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]",
      onClick: () => console.log('Navigate to Content Spark')
    },
    {
      title: "Plan Your Content",
      subtitle: "View your upcoming drafts and scheduled posts in one organized timeline.",
      actionText: "OPEN PLANNER",
      icon: CalendarDays,
      gradient: "bg-gradient-to-br from-[#06B6D4] to-[#3B82F6]",
      onClick: () => console.log('Navigate to Content Planner')
    },
    {
      title: "Find Viral Inspiration",
      subtitle: "Discover top-performing posts in your niche and trending topics.",
      actionText: "EXPLORE FEED",
      icon: Flame,
      gradient: "bg-gradient-to-br from-[#F59E0B] to-[#EF4444]",
      onClick: () => console.log('Navigate to Inspiration Feed')
    }
  ]

  return (
    <div className="flex-1 ml-64 bg-[#040715] min-h-screen">
      <div className="p-8">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {displayName}! 👋
            </h1>
            <p className="text-[#F9FAFB]/70 text-lg">
              Ready to create amazing LinkedIn content today?
            </p>
            
            {/* LinkedIn Authentication Success Message */}
            {linkedinUser && (
              <div className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-green-400 text-sm flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Successfully authenticated with LinkedIn! Your profile is now connected.
                </p>
              </div>
            )}
          </div>
          
          {/* Primary CTA */}
          <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#4F46E5]/25">
            <Plus className="w-5 h-5" />
            <span>Compose Post</span>
          </button>
        </div>

        {/* Quick Action Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <QuickActionCard
                key={index}
                title={action.title}
                subtitle={action.subtitle}
                actionText={action.actionText}
                icon={action.icon}
                gradient={action.gradient}
                onClick={action.onClick}
              />
            ))}
          </div>
        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Performance Snapshot */}
          <div>
            <PerformanceSnapshot />
          </div>

          {/* CreatorHub Academy */}
          <div>
            <CreatorHubAcademy />
          </div>
        </div>

        {/* Additional Stats or Recent Activity could go here */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quick Stats Cards */}
          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Content Library</h3>
              <div className="w-8 h-8 bg-[#4F46E5]/20 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-[#4F46E5]">47</span>
              </div>
            </div>
            <p className="text-[#F9FAFB]/70 text-sm mb-2">Total posts created</p>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-[#1F2937] rounded-full h-2">
                <div className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] h-2 rounded-full w-3/4"></div>
              </div>
              <span className="text-xs text-[#F9FAFB]/60">75% published</span>
            </div>
          </div>

          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">This Week</h3>
              <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-green-400">5</span>
              </div>
            </div>
            <p className="text-[#F9FAFB]/70 text-sm mb-2">Posts scheduled</p>
            <p className="text-xs text-green-400">+2 more than last week</p>
          </div>

          <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">AI Usage</h3>
              <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-purple-400">23</span>
              </div>
            </div>
            <p className="text-[#F9FAFB]/70 text-sm mb-2">AI assists this month</p>
            <p className="text-xs text-purple-400">32% time saved</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardContent
