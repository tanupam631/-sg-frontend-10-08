import React from 'react';
import { Zap, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Templates', href: '#templates' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'API', href: '#api' }
    ],
    Company: [
      { name: 'About Us', href: '#about' },
      { name: 'Blog', href: '#blog' },
      { name: 'Careers', href: '#careers' },
      { name: 'Contact', href: '#contact' }
    ],
    Resources: [
      { name: 'Help Center', href: '#help' },
      { name: 'LinkedIn Guide', href: '#guide' },
      { name: 'Community', href: '#community' },
      { name: 'Status', href: '#status' }
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Cookie Policy', href: '#cookies' },
      { name: 'GDPR', href: '#gdpr' }
    ]
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: '#linkedin' },
    { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: '#twitter' },
    { name: 'Email', icon: <Mail className="w-5 h-5" />, href: '#email' }
  ];

  return (
    <footer className="relative border-t border-white/10">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4F46E5]/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Supergrow.ai</span>
            </div>
            
            <p className="text-[#F9FAFB]/70 leading-relaxed mb-6 max-w-sm">
              Transform your LinkedIn presence with AI-powered content creation, stunning carousels, and smart scheduling.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-[#111827] rounded-lg border border-white/20 flex items-center justify-center text-[#F9FAFB]/60 hover:text-white hover:border-[#4F46E5] hover:bg-[#4F46E5]/10 transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-[#F9FAFB]/60 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#F9FAFB]/50 text-sm flex items-center gap-2">
              © {currentYear} Supergrow.ai | Built with 
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              by professionals for professionals
            </p>
            
            <div className="flex items-center gap-6 text-[#F9FAFB]/50 text-sm">
              <span>Made for LinkedIn growth</span>
              <div className="w-px h-4 bg-white/20"></div>
              <span>Trusted by 50K+ users</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;