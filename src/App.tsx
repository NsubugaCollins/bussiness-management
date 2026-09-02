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
import { AdminLoginPage } from './components/AdminLoginPage';
import { AppointmentPage } from './components/AppointmentPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';

const AppContent: React.FC = () => {
  const { activeTab, isAdmin } = useApp();

  const isStaffDeskView = activeTab === 'admin' && isAdmin;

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
      case 'service-detail':
        return <ServiceDetailPage />;
      case 'appointments':
        return <AppointmentPage />;
      case 'tracker':
        return <BookingTracker />;
      case 'contact':
        return <ContactSection />;
      case 'admin':
        return isAdmin ? <AdminDashboard /> : <AdminLoginPage />;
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
    <div className="app-container">
      <Header />
      <main className="main-content">
        {renderMainContent()}
      </main>
      {!isStaffDeskView && activeTab !== 'admin' && <Footer />}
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
