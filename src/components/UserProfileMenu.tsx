import React, { useState, useRef, useEffect } from 'react'
import { 
  User,
  LogOut,
  CreditCard,
  BarChart3,
  Settings,
  HelpCircle,
  Lightbulb,
  ChevronUp
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

interface UserProfileMenuProps {
  className?: string
}

export const UserProfileMenu: React.FC<UserProfileMenuProps> = ({ className = '' }) => {
  const { user, signOut } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && 
          buttonRef.current && 
          !menuRef.current.contains(event.target as Node) &&
          !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Get user display info
  const getUserDisplayInfo = () => {
    const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
    const email = user?.email || ''
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    
    return { name, email, initials }
  }

  const { name, email, initials } = getUserDisplayInfo()

  const handleLogout = async () => {
    try {
      await signOut()
      setIsOpen(false)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const menuItems = [
    {
      type: 'header' as const,
      content: (
        <div className="px-4 py-3 border-b border-white/10">
          <p className="text-xs text-[#F9FAFB]/60 uppercase tracking-wider mb-1">
            Signed in as
          </p>
          <p className="text-sm font-medium text-white truncate">{name}</p>
          <p className="text-xs text-[#F9FAFB]/70 truncate">{email}</p>
        </div>
      )
    },
    {
      type: 'link' as const,
      icon: CreditCard,
      label: 'Billing & Subscription',
      href: '#'
    },
    {
      type: 'link' as const,
      icon: BarChart3,
      label: 'Usage & Quotas',
      href: '#'
    },
    {
      type: 'link' as const,
      icon: Settings,
      label: 'Workspace Settings',
      href: '#'
    },
    {
      type: 'link' as const,
      icon: Lightbulb,
      label: 'Suggest a Feature',
      href: '#'
    },
    {
      type: 'link' as const,
      icon: HelpCircle,
      label: 'Help & Support',
      href: '#'
    },
    {
      type: 'separator' as const
    },
    {
      type: 'action' as const,
      icon: LogOut,
      label: 'Logout',
      action: handleLogout,
      variant: 'danger' as const
    }
  ]

  return (
    <div className={`relative ${className}`}>
      {/* Profile Button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 group"
      >
        {/* Avatar */}
        <div className="w-9 h-9 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-white">{initials}</span>
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0 text-left">
          <p className="text-sm font-medium text-white truncate">{name}</p>
          <p className="text-xs text-[#F9FAFB]/60 truncate">{email}</p>
        </div>

        {/* Chevron */}
        <ChevronUp 
          className={`w-4 h-4 text-[#F9FAFB]/60 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="absolute bottom-full left-0 right-0 mb-2 bg-[#1F2937] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
          style={{
            backdropFilter: 'blur(16px)',
            background: 'rgba(31, 41, 55, 0.95)',
          }}
        >
          {menuItems.map((item, index) => {
            if (item.type === 'header') {
              return <div key={index}>{item.content}</div>
            }

            if (item.type === 'separator') {
              return <div key={index} className="border-t border-white/10 my-1" />
            }

            if (item.type === 'link') {
              const Icon = item.icon
              return (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 text-sm text-[#F9FAFB] hover:text-white hover:bg-white/10 transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="w-4 h-4 text-[#F9FAFB]/60" />
                  <span>{item.label}</span>
                </a>
              )
            }

            if (item.type === 'action') {
              const Icon = item.icon
              return (
                <button
                  key={index}
                  onClick={item.action}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-all duration-200 ${
                    item.variant === 'danger'
                      ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                      : 'text-[#F9FAFB] hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              )
            }

            return null
          })}
        </div>
      )}
    </div>
  )
}

export default UserProfileMenu

