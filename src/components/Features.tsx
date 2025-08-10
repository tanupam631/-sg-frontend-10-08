import React from 'react';
import { ImageIcon, PenTool, Calendar, ArrowRight } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <ImageIcon className="w-8 h-8" />,
      title: "Stunning Carousels, No Design Skills Needed",
      description: "Choose a template, add your text, and our AI will design a professional, engaging carousel ready to post.",
      gradient: "from-[#4F46E5]/20 to-[#7C3AED]/20"
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Beat Writer's Block Forever",
      description: "Generate ideas, write compelling text posts from scratch, and repurpose content with our intelligent writing assistant.",
      gradient: "from-[#7C3AED]/20 to-[#4F46E5]/20"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Automate Your Growth",
      description: "Plan your content calendar and schedule posts in advance to maintain consistency and maximize your reach.",
      gradient: "from-[#4F46E5]/20 to-[#7C3AED]/20"
    }
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-[#7C3AED]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-[#4F46E5]/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
            Your All-in-One LinkedIn
            <br />
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              Content Toolkit
            </span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group animate-on-scroll opacity-0 translate-y-8"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative p-8 bg-[#111827] rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105 overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-[#F9FAFB] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-[#F9FAFB]/70 leading-relaxed mb-6 group-hover:text-[#F9FAFB]/90 transition-colors duration-300">
                    {feature.description}
                  </p>

                  <div className="flex items-center text-[#4F46E5] font-medium group-hover:text-[#7C3AED] transition-colors duration-300 cursor-pointer">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;