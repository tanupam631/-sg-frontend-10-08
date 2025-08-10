import React from 'react';
import { Brain, Wand2, Rocket } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <Brain className="w-12 h-12" />,
      title: "Ideate & Write",
      description: "Start with an idea or let our AI suggest topics. Write and refine your post with our smart assistant."
    },
    {
      number: "02",
      icon: <Wand2 className="w-12 h-12" />,
      title: "Design & Visualize",
      description: "Instantly turn your text into a beautiful carousel using our professionally designed templates."
    },
    {
      number: "03",
      icon: <Rocket className="w-12 h-12" />,
      title: "Schedule & Grow",
      description: "Schedule your post for the perfect time and watch your personal brand grow on autopilot."
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-[#4F46E5]/15 via-[#7C3AED]/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
            Create Perfect Content in
            <br />
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              3 Simple Steps
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-on-scroll opacity-0 translate-y-8"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-16 lg:w-32 h-px bg-gradient-to-r from-[#4F46E5]/30 to-[#7C3AED]/30 transform translate-x-8"></div>
              )}
              
              <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-20 h-20 mb-8 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-2xl text-white text-2xl font-bold shadow-xl shadow-[#4F46E5]/25 group-hover:shadow-2xl group-hover:shadow-[#4F46E5]/40 transition-all duration-300">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-[#111827] rounded-2xl border border-white/20 flex items-center justify-center text-[#4F46E5] group-hover:text-[#7C3AED] group-hover:border-white/40 transition-all duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#F9FAFB] transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-[#F9FAFB]/70 text-lg leading-relaxed max-w-sm mx-auto group-hover:text-[#F9FAFB]/90 transition-colors duration-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 animate-on-scroll opacity-0 translate-y-8 animation-delay-600">
          <button className="px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#4F46E5]/25">
            Start Creating Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;