import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Zap } from 'lucide-react'

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#040715] text-[#F9FAFB] px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            to="/"
            className="flex items-center gap-2 text-[#4F46E5] hover:text-[#7C3AED] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold">Supergrow.ai</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-[#111827] rounded-2xl border border-white/10 p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          
          <div className="space-y-8 text-[#F9FAFB]/80 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Terms</h2>
              <p>
                By accessing Supergrow.ai, you are agreeing to be bound by these terms of service, 
                all applicable laws and regulations, and agree that you are responsible for compliance 
                with any applicable local laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of Supergrow.ai for personal, 
                non-commercial transitory viewing only. This is the grant of a license, not a transfer 
                of title, and under this license you may not modify or copy the materials.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Service Availability</h2>
              <p>
                Supergrow.ai reserves the right to modify or discontinue the service (or any part thereof) 
                temporarily or permanently with or without notice. Supergrow.ai shall not be liable to 
                you or to any third party for any modification, price change, suspension or discontinuance 
                of the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Content Responsibility</h2>
              <p>
                You are responsible for all content you create, post, or share using Supergrow.ai. 
                We reserve the right to remove content that violates these terms or is deemed 
                inappropriate.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at{' '}
                <a href="mailto:support@supergrow.ai" className="text-[#4F46E5] hover:text-[#7C3AED]">
                  support@supergrow.ai
                </a>
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center text-[#F9FAFB]/60">
            <p>Last updated: January 2024</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsPage

