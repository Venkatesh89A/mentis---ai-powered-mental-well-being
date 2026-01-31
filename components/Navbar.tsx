
import React, { useState, useEffect } from 'react';
import { AppSection } from '../types';
import { Menu, X, Activity, MessageCircle, Home, BookOpen, BrainCircuit } from 'lucide-react';

interface NavbarProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: AppSection.HOME, label: 'Home', icon: <Home size={18} /> },
    { id: AppSection.DASHBOARD, label: 'Dashboard', icon: <Activity size={18} /> },
    { id: AppSection.AI_AGENT, label: 'AI Support', icon: <BrainCircuit size={18} /> },
  ];

  const handleLinkClick = (id: AppSection) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => handleLinkClick(AppSection.HOME)}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
            <BrainCircuit size={24} />
          </div>
          <span className="text-2xl font-outfit font-bold tracking-tight text-slate-900">MENTIS</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`flex items-center gap-2 font-medium transition-colors ${
                currentSection === item.id 
                ? 'text-indigo-600' 
                : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
              {currentSection === item.id && (
                <div className="w-1 h-1 bg-indigo-600 rounded-full mt-auto" />
              )}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick(AppSection.AI_AGENT)}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all hover:shadow-lg hover:shadow-indigo-100 active:scale-95"
          >
            Start Chat
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-4 flex flex-col gap-4 shadow-xl md:hidden animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`flex items-center gap-4 p-4 rounded-xl text-lg font-medium ${
                currentSection === item.id 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick(AppSection.AI_AGENT)}
            className="bg-indigo-600 text-white p-4 rounded-xl font-bold text-center mt-2 shadow-lg"
          >
            Start Free Session
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
