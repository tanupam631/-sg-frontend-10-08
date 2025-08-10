import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Templates from './components/Templates';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import ComposePostPage from './pages/ComposePostPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// Landing Page Layout (Home, Features, etc.)
const LandingLayout: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Templates />
        <Testimonials />
        <Pricing />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
};

// App Layout with Persistent Sidebar
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#040715] flex">
      <Sidebar />
      <div className="flex-1 ml-64 min-w-0">
        {children}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#040715] text-[#F9FAFB] overflow-x-hidden">
        <Routes>
          {/* Landing Page Route */}
          <Route path="/" element={<LandingLayout />} />
          
          {/* Authentication Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Legal Pages */}
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          
          {/* Protected App Routes with Persistent Layout */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<AppLayout><DashboardPage /></AppLayout>} />
            <Route path="/compose" element={<AppLayout><ComposePostPage /></AppLayout>} />
          </Route>
          
          {/* Catch-all route - redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;