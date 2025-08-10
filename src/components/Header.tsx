import React, { useState, useEffect } from 'react';
import { Menu, X, Zap, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#040715]/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Supergrow.ai</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-[#F9FAFB] hover:text-white transition-colors duration-200">
              Features
            </a>
            {user && (
              <Link
                to="/dashboard"
                className="text-[#F9FAFB] hover:text-white transition-colors duration-200"
              >
                Dashboard
              </Link>
            )}
            <a href="#templates" className="text-[#F9FAFB] hover:text-white transition-colors duration-200">
              Templates
            </a>
            <a href="#pricing" className="text-[#F9FAFB] hover:text-white transition-colors duration-200">
              Pricing
            </a>
            <a href="#blog" className="text-[#F9FAFB] hover:text-white transition-colors duration-200">
              Blog
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-[#F9FAFB]">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm">
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                </div>
                <button 
                  onClick={() => signOut()}
                  className="p-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-[#A5B4FC] hover:text-[#F9FAFB] font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-medium rounded-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200 hover:shadow-lg hover:shadow-[#4F46E5]/25"
                >
                  Get Started for Free
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#F9FAFB] hover:text-white hover:bg-white/10 transition-all duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-[#111827]/95 backdrop-blur-md rounded-lg mt-2 border border-white/10">
              <a href="#features" className="block px-3 py-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-md transition-all duration-200">
                Features
              </a>
              {user && (
                <Link
                  to="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-md transition-all duration-200"
                >
                  Dashboard
                </Link>
              )}
              <a href="#templates" className="block px-3 py-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-md transition-all duration-200">
                Templates
              </a>
              <a href="#pricing" className="block px-3 py-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-md transition-all duration-200">
                Pricing
              </a>
              <a href="#blog" className="block px-3 py-2 text-[#F9FAFB] hover:text-white hover:bg-white/10 rounded-md transition-all duration-200">
                Blog
              </a>
              <div className="pt-2 space-y-2">
                {user ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2 text-[#F9FAFB] text-sm">
                      {user.user_metadata?.full_name || user.email?.split('@')[0]}
                    </div>
                    <button 
                      onClick={() => signOut()}
                      className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all duration-200"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full px-4 py-2 text-center border border-white/20 text-[#F9FAFB] font-medium rounded-lg hover:bg-white/10 transition-all duration-200"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full px-4 py-2 text-center bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-medium rounded-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200"
                    >
                      Get Started for Free
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authMode}
      />
    </header>
  );
};

export default Header;