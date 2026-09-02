import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  Mail, 
  Calendar, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  Zap, 
  Flame,
  LogOut,
  Lock,
  LayoutDashboard,
  Server
} from 'lucide-react';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, isAdmin, setIsAdmin, isBackendConnected } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isInAdminMode = isAdmin || activeTab === 'admin';

  return (
    <header className="app-header">
      
      {/* Top Banner with Motto & Quick Contact Details (User Mode) */}
      {!isInAdminMode && (
        <div className="header-top-banner">
          <div className="max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-2 uppercase tracking-wider text-center sm:text-left text-xs sm:text-sm">
              <Flame className="w-4 h-4 shrink-0 text-blue-200 animate-bounce" />
              <span className="font-extrabold text-blue-100">OJ PROMOTIONS:</span>
              <span className="font-semibold text-blue-100">"We Bring Your Event to Life Professionally and Powerfully"</span>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold shrink-0">
              <a href="tel:+254700000000" className="flex items-center gap-1 text-white hover:underline">
                <Phone className="w-3.5 h-3.5" />
                <span>+254 700 000 000</span>
              </a>
              <span className="opacity-40">|</span>
              <a href="mailto:info@ojpromotions.com" className="flex items-center gap-1 text-white hover:underline">
                <Mail className="w-3.5 h-3.5" />
                <span>info@ojpromotions.com</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="max-w-7xl">
        <div className="header-nav-container">
          
          {/* Brand Logo */}
          <div 
            onClick={() => {
              if (isInAdminMode) {
                setActiveTab('admin');
              } else {
                setActiveTab('home');
              }
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="brand-logo-box">
              <div className="brand-logo-inner">
                <span>OJ</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-xl tracking-wider text-white font-sans">
                  OJ <span className="blue-gradient-text">PROMOTIONS</span>
                </h1>
                {isInAdminMode ? (
                  <span className="badge badge-blue">STAFF DESK</span>
                ) : (
                  <Sparkles className="w-4 h-4 text-blue-400" />
                )}
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                {isInAdminMode ? 'Operations Command & Admin Management' : 'Events & Technical Solutions'}
              </p>
            </div>
          </div>

          {/* ===== USER DASHBOARD DESKTOP NAV LINKS ===== */}
          {!isInAdminMode && (
            <nav className="hidden md:flex nav-pills-bar">
              <button
                onClick={() => setActiveTab('home')}
                className={`nav-pill-btn ${activeTab === 'home' ? 'active' : ''}`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`nav-pill-btn ${activeTab === 'services' ? 'active' : ''}`}
              >
                Our Services
              </button>
              <button
                onClick={() => setActiveTab('booking')}
                className={`nav-pill-btn ${activeTab === 'booking' ? 'active' : ''}`}
              >
                Book Services
              </button>
              <button
                onClick={() => setActiveTab('appointments')}
                className={`nav-pill-btn ${activeTab === 'appointments' ? 'active' : ''}`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Appointment</span>
              </button>
              <button
                onClick={() => setActiveTab('tracker')}
                className={`nav-pill-btn ${activeTab === 'tracker' ? 'active' : ''}`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Track Booking</span>
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className={`nav-pill-btn ${activeTab === 'contact' ? 'active' : ''}`}
              >
                Contact Us
              </button>
            </nav>
          )}

          {/* ===== ADMIN DASHBOARD DESKTOP TOP BAR ===== */}
          {isInAdminMode && (
            <div className="hidden md:flex items-center gap-4 bg-[#0e172a] px-4 py-2 rounded-2xl border border-blue-500/30">
              <div className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-black text-white uppercase tracking-wider">Staff Desk View</span>
              </div>
              <span className="text-slate-700">|</span>
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isBackendConnected ? 'Java API Connected' : 'Local Data Mode'}</span>
              </div>
            </div>
          )}

          {/* Action CTAs & Staff Login / Exit Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            {isInAdminMode ? (
              <button
                onClick={() => {
                  setIsAdmin(false);
                  setActiveTab('home');
                }}
                className="btn btn-outline text-xs"
              >
                <LogOut className="w-4 h-4" />
                <span>Exit Admin Portal</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('admin')}
                  className="btn btn-secondary text-xs"
                  title="Staff & Technical Operations Portal"
                >
                  <Lock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Staff Portal</span>
                </button>

                <button
                  onClick={() => setActiveTab('booking')}
                  className="btn btn-primary text-xs uppercase tracking-wider"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Instant Quote</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {isInAdminMode ? (
              <button
                onClick={() => {
                  setIsAdmin(false);
                  setActiveTab('home');
                }}
                className="btn btn-outline text-xs"
              >
                <LogOut className="w-4 h-4" />
                <span>Exit</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveTab('admin')}
                className="btn btn-secondary text-xs"
              >
                <Lock className="w-3 h-3 text-blue-400" />
                <span>Staff</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu (User Mode) */}
      {mobileMenuOpen && !isInAdminMode && (
        <div className="md:hidden bg-[#091122] border-b border-blue-900/50 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'home' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            Home Overview
          </button>
          <button
            onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'services' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            Our Services Catalog
          </button>
          <button
            onClick={() => { setActiveTab('booking'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'booking' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            Book Services
          </button>
          <button
            onClick={() => { setActiveTab('appointments'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${
              activeTab === 'appointments' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            <span>Schedule Appointment</span>
            <Calendar className="w-4 h-4 text-blue-400" />
          </button>
          <button
            onClick={() => { setActiveTab('tracker'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'tracker' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            Track My Booking
          </button>
          <button
            onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              activeTab === 'contact' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
            }`}
          >
            Contact OJ Promotions
          </button>
        </div>
      )}
    </header>
  );
};
