import React from 'react'
import { 
  LayoutDashboard, 
  BarChart3, 
  Settings, 
  PenSquare, 
  Wand2, 
  GalleryVerticalEnd, 
  Mic, 
  CalendarDays, 
  MessageSquarePlus, 
  Flame, 
  Users, 
  Bot,
  Zap
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import UserProfileMenu from './UserProfileMenu'

interface NavigationItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  isRoute?: boolean
}

interface NavigationSection {
  title?: string
  items: NavigationItem[]
}

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigationSections: NavigationSection[] = [
    {
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', isRoute: true },
        { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '#', isRoute: false },
        { id: 'settings', label: 'Settings', icon: Settings, href: '#', isRoute: false }
      ]
    },
    {
      title: 'CREATE',
      items: [
        { id: 'compose', label: 'Compose Post', icon: PenSquare, href: '/compose', isRoute: true },
        { id: 'content-spark', label: 'Content Spark', icon: Wand2, href: '#', isRoute: false },
        { id: 'carousel-studio', label: 'Carousel Studio', icon: GalleryVerticalEnd, href: '#', isRoute: false },
        { id: 'voice-note', label: 'Voice Note', icon: Mic, href: '#', isRoute: false }
      ]
    },
    {
      title: 'PLAN & ENGAGE',
      items: [
        { id: 'content-planner', label: 'Content Planner', icon: CalendarDays, href: '#', isRoute: false },
        { id: 'engagement-hub', label: 'Engagement Hub', icon: MessageSquarePlus, href: '#', isRoute: false }
      ]
    },
    {
      title: 'DISCOVER & AUTOMATE',
      items: [
        { id: 'inspiration-feed', label: 'Inspiration Feed', icon: Flame, href: '#', isRoute: false },
        { id: 'influencer-watchlist', label: 'Influencer Watchlist', icon: Users, href: '#', isRoute: false },
        { id: 'ai-autopilot', label: 'AI Autopilot', icon: Bot, href: '#', isRoute: false }
      ]
    }
  ]

  return (
    <div className="w-64 h-screen bg-[#111827] border-r border-white/10 fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">CreatorHub</h1>
            <p className="text-xs text-[#F9FAFB]/60">Content Creation Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 sidebar-scroll">
        <div className="px-3 space-y-8">
          {navigationSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {section.title && (
                <div className="px-3 mb-3">
                  <h3 className="text-xs font-semibold text-[#F9FAFB]/40 uppercase tracking-wider">
                    {section.title}
                  </h3>
                </div>
              )}
              
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = location.pathname.startsWith(item.href) && item.href !== '#'
                  const Icon = item.icon
                  
                  const linkContent = (
                    <>
                      <Icon className={`mr-3 w-5 h-5 transition-colors ${
                        isActive ? 'text-white' : 'text-[#F9FAFB]/60 group-hover:text-white'
                      }`} />
                      {item.label}
                      
                      {isActive && (
                        <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </>
                  );

                  if (item.isRoute) {
                    return (
                      <Link
                        key={item.id}
                        to={item.href}
                        className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-lg'
                            : 'text-[#F9FAFB]/70 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {linkContent}
                      </Link>
                    )
                  }
                  
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-lg'
                          : 'text-[#F9FAFB]/70 hover:text-white hover:bg-white/10'
                      }`}
                      onClick={(e) => {
                        if (item.href === '#') {
                          e.preventDefault();
                          // Optionally, you can add a "coming soon" alert here
                          // alert(`'${item.label}' feature is coming soon!`);
                        }
                      }}
                    >
                      {linkContent}
                    </a>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="p-4 border-t border-white/10">
        <UserProfileMenu />
      </div>
    </div>
  )
}

export default Sidebar
