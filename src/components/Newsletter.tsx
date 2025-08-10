import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { newsletterService } from '../services/newsletterService';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [subscriberCount, setSubscriberCount] = useState(25000); // Default fallback

  // Fetch subscriber count on component mount
  useEffect(() => {
    const fetchSubscriberCount = async () => {
      try {
        const count = await newsletterService.getSubscriberCount();
        if (count !== undefined) {
          setSubscriberCount(count);
        }
      } catch (error) {
        console.error('Failed to fetch subscriber count:', error);
        // Use fallback count if fetch fails
      }
    };

    fetchSubscriberCount();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await newsletterService.subscribe({ email, source: 'homepage' });
      setIsSubmitted(true);
      setEmail('');
      
      // Update subscriber count locally
      setSubscriberCount(prev => prev + 1);
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err: any) {
      setError(err.message || 'Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Gradient Spotlight */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-[#4F46E5]/20 via-[#7C3AED]/15 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center animate-on-scroll opacity-0 translate-y-8">
        {/* Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-[#4F46E5]/25">
          <Mail className="w-10 h-10 text-white" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
          Ready to Level-Up Your
          <br />
          <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
            LinkedIn Game?
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-xl text-[#F9FAFB]/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join our newsletter for exclusive LinkedIn growth tips, content strategies, and product updates delivered weekly.
        </p>

        {/* Error Message */}
        {error && (
          <div className="max-w-lg mx-auto mb-6">
            <div className="flex items-center justify-center gap-3 text-red-400 text-lg font-medium p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          </div>
        )}

        {/* Email Form */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full px-6 py-4 bg-[#111827] border border-white/20 rounded-xl text-[#F9FAFB] placeholder-[#F9FAFB]/50 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 transition-all duration-300 text-lg disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-semibold rounded-xl hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#4F46E5]/25 flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="max-w-lg mx-auto">
            <div className="flex items-center justify-center gap-3 text-green-400 text-xl font-semibold p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
              <CheckCircle className="w-6 h-6" />
              Thanks for subscribing! Check your email for confirmation.
            </div>
          </div>
        )}

        {/* Privacy Note */}
        <p className="text-[#F9FAFB]/50 text-sm mt-6">
          We respect your privacy. Unsubscribe at any time.
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mt-12 text-center animate-on-scroll opacity-0 translate-y-8 animation-delay-200">
          <div className="text-[#F9FAFB]/60">
            <div className="text-2xl font-bold text-white">
              {subscriberCount >= 1000 
                ? `${Math.floor(subscriberCount / 1000)}K+` 
                : `${subscriberCount}+`
              }
            </div>
            <div className="text-sm">Newsletter Subscribers</div>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-[#F9FAFB]/60">
            <div className="text-2xl font-bold text-white">4.8/5</div>
            <div className="text-sm">Content Rating</div>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-[#F9FAFB]/60">
            <div className="text-2xl font-bold text-white">Weekly</div>
            <div className="text-sm">Growth Tips</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;