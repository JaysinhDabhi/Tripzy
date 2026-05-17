import { useState, useRef } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrendingSection from './components/TrendingSection';
import TripPreferenceForm from './components/TripPreferenceForm';
import Footer from './components/Footer';
import LoginSignupModal from './components/LoginSignupModal';
import BookingConfirmationModal from './components/BookingConfirmationModal';
import AgentConsole from './components/AgentConsole';
import ContributorsSection from './components/ContributorsSection';

function AppContent() {
  const [heroDestination, setHeroDestination] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingContext, setSelectedBookingContext] = useState(null);
  
  const { isLoggedIn } = useAuth();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openLoginModal = () => {
    setLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setLoginModalOpen(false);
  };

  const onLoginSuccess = () => {
    setLoginModalOpen(false);
    scrollTo('plan-trip');
  };

  const handleStartPlanning = (destination) => {
    setHeroDestination(destination || '');
    scrollTo('plan-trip');
  };

  const handlePlanNow = () => {
    scrollTo('plan-trip');
  };

  const handleBookHotelClick = (context) => {
     setSelectedBookingContext(context);
     setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col">
      <Navbar
        onPlanNow={openLoginModal}
        isLoggedIn={isLoggedIn}
      />
      <main className="flex-1 bg-brand-cream">
        <HeroSection onStartPlanning={handleStartPlanning} initialDestination={heroDestination} />
        <TrendingSection onSelect={handleStartPlanning} />
        <TripPreferenceForm
          initialDestination={heroDestination}
          onBookClick={handleBookHotelClick}
        />
        <ContributorsSection />
      </main>
      <Footer />

      <LoginSignupModal
        isOpen={loginModalOpen}
        onClose={closeLoginModal}
        afterSuccess={onLoginSuccess}
      />
      
      {bookingModalOpen && (
        <BookingConfirmationModal 
          isOpen={bookingModalOpen} 
          onClose={() => setBookingModalOpen(false)} 
          bookingContext={selectedBookingContext} 
        />
      )}

      <AgentConsole />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
