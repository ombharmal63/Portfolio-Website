import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PortfolioPage from './pages/PortfolioPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');

  const handleViewChange = (view: ViewState) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <HomePage onNavigate={handleViewChange} />;
      case 'PORTFOLIO':
        return <PortfolioPage />;
      case 'ABOUT':
        return <AboutPage />;
      case 'CONTACT':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleViewChange} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#F5F5F7] text-[#1D1D1F]">
      <Navigation currentView={currentView} onChangeView={handleViewChange} />
      
      <main className="flex-grow flex flex-col">
        {renderView()}
      </main>

      <Footer />
    </div>
  );
};

export default App;