import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BookingWizard } from './components/BookingWizard';
import { BookingTracker } from './components/BookingTracker';
import { ContactSection } from './components/ContactSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AppointmentModal } from './components/AppointmentModal';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderMainContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero />
            <ServicesSection />
            <ContactSection />
          </>
        );
      case 'services':
        return <ServicesSection />;
      case 'booking':
        return <BookingWizard />;
      case 'tracker':
        return <BookingTracker />;
      case 'contact':
        return <ContactSection />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <>
            <Hero />
            <ServicesSection />
          </>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#070e17]">
      <Header />
      <main className="flex-1">
        {renderMainContent()}
      </main>
      {activeTab !== 'admin' && <Footer />}
      <AppointmentModal />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
