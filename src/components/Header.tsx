import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  Mail, 
  Calendar, 
  Search, 
  ShieldCheck, 
  UserCheck, 
  Menu, 
  X, 
  Sparkles, 
  Zap, 
  Volume2, 
  Tv, 
  Flame 
} from 'lucide-react';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, isAdmin, setIsAdmin, openAppointmentModal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#070e17]/90 backdrop-blur-md border-b border-amber-500/20 transition-all duration-300">
      {/* Top Banner with Motto & Quick Contact Details */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-slate-950 font-bold px-4 py-1.5 text-xs sm:text-sm tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-black uppercase tracking-wider text-center sm:text-left">
            <Flame className="w-4 h-4 animate-bounce shrink-0 text-amber-950" />
            <span>OJ PROMOTIONS:</span>
            <span className="font-extrabold underline decoration-amber-950/40">"We Bring Your Event to Life Professionally and Powerfully"</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold shrink-0">
            <a href="tel:+254700000000" className="flex items-center gap-1 hover:underline">
              <Phone className="w-3.5 h-3.5" />
              <span>+254 700 000 000</span>
            </a>
            <span className="opacity-40">|</span>
            <a href="mailto:info@ojpromotions.com" className="flex items-center gap-1 hover:underline">
              <Mail className="w-3.5 h-3.5" />
              <span>info@ojpromotions.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0b1019] rounded-[10px] flex items-center justify-center">
                <span className="font-black text-xl text-amber-400 font-sans tracking-tight">OJ</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-xl tracking-wider text-white font-sans">
                  OJ <span className="text-amber-400">PROMOTIONS</span>
                </h1>
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Events & Tech Solutions</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0d1421]/70 p-1.5 rounded-full border border-slate-800">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeTab === 'home'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeTab === 'services'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Our Services
            </button>
            <button
              onClick={() => setActiveTab('booking')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeTab === 'booking'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Book Services
            </button>
            <button
              onClick={openAppointmentModal}
              className="px-4 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Appointment</span>
            </button>
            <button
              onClick={() => setActiveTab('tracker')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === 'tracker'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Booking</span>
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeTab === 'contact'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Action CTAs & Admin Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                setActiveTab(isAdmin ? 'home' : 'admin');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all ${
                isAdmin 
                  ? 'bg-amber-500/10 border-amber-500 text-amber-400 hover:bg-amber-500/20' 
                  : 'border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
              title="Toggle Admin Management Portal"
            >
              {isAdmin ? <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> : <UserCheck className="w-3.5 h-3.5" />}
              <span>{isAdmin ? 'Admin Mode (Active)' : 'Provider Desk'}</span>
            </button>

            <button
              onClick={() => setActiveTab('booking')}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/25 transition-all hover:scale-105 text-xs uppercase tracking-wider flex items-center gap-2"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Instant Quote</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                setActiveTab(isAdmin ? 'home' : 'admin');
              }}
              className="p-2 rounded-lg border border-slate-800 text-xs text-amber-400 font-semibold flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdmin ? 'Admin' : 'Desk'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a101b] border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'home' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            Home Overview
          </button>
          <button
            onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'services' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            Our Services Catalog
          </button>
          <button
            onClick={() => { setActiveTab('booking'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'booking' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            Book Services
          </button>
          <button
            onClick={() => { openAppointmentModal(); setMobileMenuOpen(false); }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 flex items-center justify-between"
          >
            <span>Schedule Appointment</span>
            <Calendar className="w-4 h-4 text-amber-400" />
          </button>
          <button
            onClick={() => { setActiveTab('tracker'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'tracker' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            Track My Booking
          </button>
          <button
            onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'contact' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            Contact OJ Promotions
          </button>
        </div>
      )}
    </header>
  );
};
