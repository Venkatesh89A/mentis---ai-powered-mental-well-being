
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import AIAgent from './components/AIAgent';
import { AppSection } from './types';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);

  // Handle section routing (simulated)
  const renderSection = () => {
    switch (currentSection) {
      case AppSection.HOME:
        return <Home onNavigate={setCurrentSection} />;
      case AppSection.DASHBOARD:
        return <Dashboard />;
      case AppSection.AI_AGENT:
        return <AIAgent />;
      default:
        return <Home onNavigate={setCurrentSection} />;
    }
  };

  // Smooth scroll to top when changing sections
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  return (
    <div className="relative min-h-screen">
      <Navbar 
        currentSection={currentSection} 
        onNavigate={setCurrentSection} 
      />
      
      <main className="transition-all duration-500 ease-in-out">
        {renderSection()}
      </main>

      {/* Global Quick Action Bubble for AI Agent (Persistent CTA) */}
      {currentSection !== AppSection.AI_AGENT && (
        <button 
          onClick={() => setCurrentSection(AppSection.AI_AGENT)}
          className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white w-16 h-16 rounded-full shadow-2xl shadow-indigo-400 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden"
          aria-label="Talk to AI"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          {/* Tooltip */}
          <span className="absolute right-20 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Need support? 
          </span>
        </button>
      )}
    </div>
  );
};

export default App;
