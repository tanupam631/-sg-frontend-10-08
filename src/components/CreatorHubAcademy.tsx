import React from 'react'
import { Play, Clock, BookOpen } from 'lucide-react'

interface TutorialVideo {
  id: string
  title: string
  duration: string
  thumbnail: string
  category: string
  isNew?: boolean
}

export const CreatorHubAcademy: React.FC = () => {
  const tutorials: TutorialVideo[] = [
    {
      id: '1',
      title: 'How to Write the Perfect LinkedIn Hook',
      duration: '8:42',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop&crop=faces',
      category: 'Writing',
      isNew: true
    },
    {
      id: '2',
      title: 'Mastering Carousels for Maximum Engagement',
      duration: '12:15',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop&crop=center',
      category: 'Design'
    },
    {
      id: '3',
      title: 'Using AI Autopilot to Save Time',
      duration: '6:33',
      thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop&crop=center',
      category: 'Automation',
      isNew: true
    },
    {
      id: '4',
      title: 'Building Your Personal Brand Strategy',
      duration: '15:20',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop&crop=faces',
      category: 'Strategy'
    }
  ]

  return (
    <div className="bg-[#111827] rounded-2xl border border-white/10 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">CreatorHub Academy</h3>
          <p className="text-[#F9FAFB]/70 text-sm">Level up your LinkedIn game with expert tutorials</p>
        </div>
        <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Tutorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tutorials.map((tutorial) => (
          <div 
            key={tutorial.id}
            className="group bg-[#1F2937] rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video bg-gray-800 overflow-hidden">
              <img 
                src={tutorial.thumbnail} 
                alt={tutorial.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-white ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 flex items-center space-x-1">
                <Clock className="w-3 h-3 text-white" />
                <span className="text-xs text-white">{tutorial.duration}</span>
              </div>

              {/* New Badge */}
              {tutorial.isNew && (
                <div className="absolute top-2 left-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full px-2 py-1">
                  <span className="text-xs font-medium text-white">NEW</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Category */}
              <div className="mb-2">
                <span className="inline-block px-2 py-1 bg-[#4F46E5]/20 text-[#4F46E5] text-xs font-medium rounded">
                  {tutorial.category}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-sm font-medium text-white group-hover:text-[#4F46E5] transition-colors line-clamp-2">
                {tutorial.title}
              </h4>
            </div>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-6 pt-4 border-t border-white/10 text-center">
        <a 
          href="#" 
          className="inline-flex items-center text-sm font-medium text-[#4F46E5] hover:text-[#7C3AED] transition-colors"
        >
          Browse all tutorials
          <BookOpen className="w-4 h-4 ml-1" />
        </a>
      </div>
    </div>
  )
}

export default CreatorHubAcademy

