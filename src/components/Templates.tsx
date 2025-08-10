import React from 'react';
import { Eye, ArrowLeft, ArrowRight } from 'lucide-react';

const Templates = () => {
  const templates = [
    {
      title: "Thought Leadership",
      description: "Share insights and establish authority",
      color: "from-blue-500/20 to-indigo-500/20",
      preview: "https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    },
    {
      title: "Listicle",
      description: "Engaging numbered lists that perform",
      color: "from-purple-500/20 to-pink-500/20",
      preview: "https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    },
    {
      title: "Case Study",
      description: "Showcase results and success stories",
      color: "from-green-500/20 to-emerald-500/20",
      preview: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    },
    {
      title: "Personal Story",
      description: "Connect through authentic experiences",
      color: "from-orange-500/20 to-red-500/20",
      preview: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    },
    {
      title: "Tips & Tricks",
      description: "Quick actionable advice for professionals",
      color: "from-teal-500/20 to-cyan-500/20",
      preview: "https://images.pexels.com/photos/3184434/pexels-photo-3184434.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    },
    {
      title: "Industry News",
      description: "Commentary on latest trends and updates",
      color: "from-violet-500/20 to-purple-500/20",
      preview: "https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
    }
  ];

  return (
    <section id="templates" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/6 w-64 h-64 bg-gradient-radial from-[#4F46E5]/10 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/3 right-1/6 w-64 h-64 bg-gradient-radial from-[#7C3AED]/10 to-transparent rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
            Templates for Every
            <br />
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              Professional Niche
            </span>
          </h2>
          <p className="text-xl text-[#F9FAFB]/70 max-w-2xl mx-auto">
            Choose from our library of professionally designed carousel templates, each optimized for maximum engagement.
          </p>
        </div>

        {/* Templates Gallery */}
        <div className="relative">
          <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-hide">
            <div className="absolute left-0 top-0 bottom-6 w-8 bg-gradient-to-r from-[#040715] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-6 w-8 bg-gradient-to-l from-[#040715] to-transparent z-10 pointer-events-none"></div>
            
            {templates.map((template, index) => (
              <div
                key={index}
                className="group flex-shrink-0 w-80 animate-on-scroll opacity-0 translate-y-8"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-[#111827] rounded-2xl border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-500 hover:transform hover:scale-105 hover:-rotate-1">
                  {/* Template Preview */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-80`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-20 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <Eye className="w-8 h-8 text-white/60" />
                      </div>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#F9FAFB] transition-colors duration-300">
                      {template.title}
                    </h3>
                    <p className="text-[#F9FAFB]/60 text-sm mb-4 group-hover:text-[#F9FAFB]/80 transition-colors duration-300">
                      {template.description}
                    </p>
                    
                    <button className="w-full px-4 py-2 bg-gradient-to-r from-[#4F46E5]/20 to-[#7C3AED]/20 text-[#4F46E5] border border-[#4F46E5]/30 rounded-lg hover:from-[#4F46E5] hover:to-[#7C3AED] hover:text-white transition-all duration-300 font-medium flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/0 to-[#7C3AED]/0 group-hover:from-[#4F46E5]/5 group-hover:to-[#7C3AED]/5 transition-all duration-500 pointer-events-none"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery Controls */}
          <div className="flex justify-center mt-8 gap-4">
            <button className="p-3 bg-[#111827] border border-white/20 rounded-lg text-[#F9FAFB]/60 hover:text-white hover:border-white/40 transition-all duration-300">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="p-3 bg-[#111827] border border-white/20 rounded-lg text-[#F9FAFB]/60 hover:text-white hover:border-white/40 transition-all duration-300">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-on-scroll opacity-0 translate-y-8 animation-delay-600">
          <button className="px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#4F46E5]/25">
            Browse All Templates
          </button>
        </div>
      </div>
    </section>
  );
};

export default Templates;