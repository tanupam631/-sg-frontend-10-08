import React, { useState } from 'react';
import { Check, Star, Zap, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { userService } from '../services/userService';
import AuthModal from './AuthModal';

const Pricing = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'business' | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  
  const { user } = useAuth();

  const handlePlanSelection = async (planId: 'free' | 'pro' | 'business') => {
    if (!user) {
      setSelectedPlan(planId);
      setAuthModalOpen(true);
      return;
    }

    setLoading(planId);
    
    try {
      // For free plan, just update the user's profile
      if (planId === 'free') {
        await userService.updateSubscription(user.id, 'free', 'active');
        await userService.trackEvent(user.id, 'plan_selected', { plan: 'free' });
        alert('Welcome to Supergrow.ai! You can now start creating content.');
      } else {
        // For paid plans, you would typically redirect to Stripe or payment processor
        // For now, we'll just track the event and show a message
        await userService.trackEvent(user.id, 'plan_selection_attempt', { plan: planId });
        alert(`Redirecting to payment for ${planId} plan...`);
        // Here you would integrate with Stripe or your payment processor
        // window.location.href = `/checkout?plan=${planId}`;
      }
    } catch (error) {
      console.error('Error selecting plan:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "3 AI posts per month",
        "1 carousel template",
        "Basic scheduling",
        "Community support"
      ],
      buttonText: "Get Started Free",
      buttonStyle: "bg-[#111827] border border-white/20 text-[#F9FAFB] hover:border-white/40 hover:bg-white/5",
      planId: "free" as const
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "Most popular for growing professionals",
      features: [
        "Unlimited AI posts",
        "50+ carousel templates",
        "Advanced scheduling",
        "Analytics dashboard",
        "Priority support",
        "Custom branding"
      ],
      buttonText: "Choose Pro",
      buttonStyle: "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white hover:from-[#4338CA] hover:to-[#6D28D9]",
      popular: true,
      badge: "Most Popular",
      planId: "pro" as const
    },
    {
      name: "Business",
      price: "$79",
      period: "per month",
      description: "For teams and agencies",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "White-label solutions",
        "API access",
        "Dedicated support",
        "Custom integrations"
      ],
      buttonText: "Choose Business",
      buttonStyle: "bg-[#111827] border border-white/20 text-[#F9FAFB] hover:border-white/40 hover:bg-white/5",
      planId: "business" as const
    }
  ];

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-radial from-[#4F46E5]/10 via-[#7C3AED]/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-[#F9FAFB]/80 bg-clip-text text-transparent">
            Find the Perfect Plan
            <br />
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              for Your Growth
            </span>
          </h2>
          <p className="text-xl text-[#F9FAFB]/70 max-w-2xl mx-auto">
            Start free and scale as you grow. All plans include our core AI features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative animate-on-scroll opacity-0 translate-y-8 ${
                plan.popular ? 'transform scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className={`relative p-8 rounded-2xl border transition-all duration-500 hover:transform hover:scale-105 overflow-hidden ${
                plan.popular 
                  ? 'bg-[#111827] border-[#4F46E5] shadow-2xl shadow-[#4F46E5]/20' 
                  : 'bg-[#111827] border-white/10 hover:border-white/30'
              }`}>
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-sm font-semibold rounded-full flex items-center gap-2">
                      <Star className="w-4 h-4 fill-current" />
                      {plan.badge}
                    </div>
                  </div>
                )}

                {/* Gradient Background */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/10 to-[#7C3AED]/10"></div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-4xl md:text-5xl font-bold text-white">{plan.price}</span>
                      <span className="text-[#F9FAFB]/60 text-lg">/{plan.period}</span>
                    </div>
                    <p className="text-[#F9FAFB]/70">{plan.description}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-full flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-[#F9FAFB]/90">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button 
                    onClick={() => handlePlanSelection(plan.planId)}
                    disabled={loading === plan.planId}
                    className={`w-full px-6 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                      plan.popular ? 'hover:shadow-[#4F46E5]/25' : ''
                    } ${plan.buttonStyle} disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2`}
                  >
                    {loading === plan.planId ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      plan.buttonText
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16 animate-on-scroll opacity-0 translate-y-8 animation-delay-600">
          <div className="flex items-center justify-center gap-2 text-[#F9FAFB]/60 mb-4">
            <Zap className="w-5 h-5" />
            <span>14-day money-back guarantee • Cancel anytime • No setup fees</span>
          </div>
          <p className="text-[#F9FAFB]/50 text-sm">
            Need a custom plan for your enterprise? <a href="#contact" className="text-[#4F46E5] hover:text-[#7C3AED] transition-colors duration-200">Contact our sales team</a>
          </p>
        </div>
      </div>
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setSelectedPlan(null);
        }}
        defaultMode="signup"
      />
    </section>
  );
};

export default Pricing;