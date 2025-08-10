import React from 'react';
import { Star, Linkedin } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Founder @ TechVenture",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      quote: "Supergrow transformed my LinkedIn presence completely. My engagement increased by 400% in just two months, and I've closed three major deals from connections made through my content.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      title: "Growth Marketing Lead @ ScaleUp",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      quote: "The AI carousel generator is incredible. What used to take me hours now takes minutes, and the designs look more professional than anything I could create myself. Game changer!",
      rating: 5
    },
    {
      name: "Emily Foster",
      title: "Personal Brand Strategist",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      quote: "I've tried every LinkedIn tool out there, but nothing comes close to Supergrow's AI writing assistant. It understands my voice and helps me create content that truly resonates with my audience.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gradient-radial from-[#7C3AED]/8 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-[#4F46E5]/8 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
            Loved by Professionals
            <br />
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              on LinkedIn
            </span>
          </h2>
          <p className="text-xl text-[#F9FAFB]/70 max-w-2xl mx-auto">
            See how thousands of professionals are growing their personal brands with Supergrow.ai
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group animate-on-scroll opacity-0 translate-y-8"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative p-8 bg-[#111827] rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:transform hover:scale-105 overflow-hidden">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/5 to-[#7C3AED]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Rating */}
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[#F9FAFB]/90 text-lg leading-relaxed mb-8 group-hover:text-white transition-colors duration-300">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300"
                      />
                      <div>
                        <h4 className="text-white font-semibold group-hover:text-[#F9FAFB] transition-colors duration-300">
                          {testimonial.name}
                        </h4>
                        <p className="text-[#F9FAFB]/60 text-sm group-hover:text-[#F9FAFB]/80 transition-colors duration-300">
                          {testimonial.title}
                        </p>
                      </div>
                    </div>

                    <div className="w-8 h-8 bg-[#0077B5] rounded-lg flex items-center justify-center">
                      <Linkedin className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-on-scroll opacity-0 translate-y-8 animation-delay-600">
          {[
            { value: "50K+", label: "Active Users" },
            { value: "2M+", label: "Posts Created" },
            { value: "400%", label: "Avg. Engagement Boost" },
            { value: "4.9/5", label: "User Rating" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-[#F9FAFB]/60 text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;