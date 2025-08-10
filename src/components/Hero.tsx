import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const logos = [
    'TechCorp', 'StartupX', 'InnovateIO', 'GrowthLab', 'BuildCo', 'ScaleUp'
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      {/* 3D Spline Background */}
      <div className="absolute inset-0 w-full h-full">
        <iframe 
          src='https://my.spline.design/worldplanet-J4fR9A4iN25DwN3spFMjZDtS/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="w-full h-full object-cover"
          style={{ border: 'none' }}
        />
      </div>
      
      {/* Dark Overlay for Content Readability */}
      <div className="absolute inset-0 bg-[#040715]/60 backdrop-blur-[1px]"></div>
      
      {/* Additional Gradient Overlay for Better Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040715]/40 via-transparent to-[#040715]/80"></div>

      <div className="relative max-w-7xl mx-auto text-center animate-on-scroll opacity-0 translate-y-8">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#F9FAFB] to-gray-300 bg-clip-text text-transparent leading-tight drop-shadow-2xl">
          Turn Your Ideas into
          <br />
          <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent drop-shadow-2xl">
            Viral LinkedIn Content
          </span>
          <br />
          with AI
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-[#F9FAFB]/90 mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
          Supergrow helps you write engaging posts, design stunning carousels, and schedule your content to build authority on LinkedIn.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link 
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-lg font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#4F46E5]/25 backdrop-blur-sm border border-white/10"
          >
            Create Your First Post Free
            <ArrowRight className="w-5 h-5" />
          </Link>
          
          <button className="px-8 py-4 text-[#F9FAFB] text-lg font-medium rounded-xl border border-white/30 hover:border-white/50 hover:bg-white/10 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm">
            <Play className="w-5 h-5" />
            Watch a 2-Min Demo
          </button>
        </div>

        {/* Social Proof */}
        <div className="animate-on-scroll opacity-0 translate-y-8 animation-delay-200">
          <p className="text-[#F9FAFB]/70 text-sm mb-8 drop-shadow-md">
            Trusted by 50,000+ Founders, Marketers, and Creators
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {logos.map((logo, index) => (
              <div
                key={logo}
                className="px-6 py-2 bg-white/15 rounded-lg backdrop-blur-md border border-white/30 text-[#F9FAFB]/90 font-medium shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;