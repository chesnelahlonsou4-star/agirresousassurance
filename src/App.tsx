import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { DomainsSection } from './components/DomainsSection';
import { ProcessSection } from './components/ProcessSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialSection } from './components/TestimonialSection';
import { ApplicationForm } from './components/ApplicationForm';
import { SuccessModal } from './components/SuccessModal';
import { LoginModal } from './components/LoginModal';
import { AdminPanel } from './components/AdminPanel';
import { LiveChat } from './components/LiveChat';
import { Footer } from './components/Footer';

export function App() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    setIsAdminLoggedIn(true);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  if (isAdminLoggedIn) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0B1F3A] text-white selection:bg-[#F39C12] selection:text-white font-sans antialiased">
        <Navbar onOpenAdmin={() => setShowLoginModal(true)} />
        <Hero />
        <Ticker />
        <AboutSection />
        <StatsSection />
        <DomainsSection />
        <ProcessSection />
        <GallerySection />
        <TestimonialSection />
        <ApplicationForm onSuccess={() => setShowSuccessModal(true)} />
        <Footer onOpenAdmin={() => setShowLoginModal(true)} />

        {/* Live Floating Chat */}
        <LiveChat />

        {/* Modals */}
        {showSuccessModal && (
          <SuccessModal onClose={() => setShowSuccessModal(false)} />
        )}

        {showLoginModal && (
          <LoginModal
            isOpen={showLoginModal}
            onClose={() => setShowLoginModal(false)}
            onSuccess={handleLoginSuccess}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;

