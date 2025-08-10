import React from 'react'
import { ArrowRight, LucideIcon } from 'lucide-react'

interface QuickActionCardProps {
  title: string
  subtitle: string
  actionText: string
  icon: LucideIcon
  gradient: string
  onClick?: () => void
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  subtitle,
  actionText,
  icon: Icon,
  gradient,
  onClick
}) => {
  return (
    <div 
      className="group relative overflow-hidden bg-[#111827] rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300 cursor-pointer hover:scale-105"
      onClick={onClick}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity ${gradient}`}></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Text Content */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white">
            {title}
          </h3>
          <p className="text-[#F9FAFB]/70 text-sm leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Action */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#4F46E5] group-hover:text-white transition-colors">
            {actionText}
          </span>
          <ArrowRight className="w-4 h-4 text-[#4F46E5] group-hover:text-white group-hover:translate-x-1 transition-all" />
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/0 via-[#4F46E5]/5 to-[#7C3AED]/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  )
}

export default QuickActionCard

