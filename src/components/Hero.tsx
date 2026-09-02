import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Zap, 
  Calendar, 
  Volume2, 
  Tv, 
  Layers, 
  Power, 
  Wind, 
  Wrench, 
  Megaphone,
  ArrowRight
} from 'lucide-react';
import { ServiceCategory } from '../types';

export const Hero: React.FC = () => {
  const { setActiveTab, setActiveCategory, openAppointmentModal } = useApp();

  const serviceShortcuts: { cat: ServiceCategory; title: string; icon: React.ReactNode }[] = [
    { cat: 'event-management', title: 'Event Management', icon: <Megaphone className="w-5 h-5 text-blue-400" /> },
    { cat: 'sound-system', title: 'Sound System Hire', icon: <Volume2 className="w-5 h-5 text-blue-400" /> },
    { cat: 'stage-lighting', title: 'Stage & Lighting', icon: <Layers className="w-5 h-5 text-blue-400" /> },
    { cat: 'screens-projector', title: 'Screens & Projectors', icon: <Tv className="w-5 h-5 text-blue-400" /> },
    { cat: 'electrical', title: 'Electrical Services', icon: <Power className="w-5 h-5 text-blue-400" /> },
    { cat: 'air-conditioning', title: 'Air Conditioning', icon: <Wind className="w-5 h-5 text-blue-400" /> },
    { cat: 'technical-support', title: 'Technical Support', icon: <Wrench className="w-5 h-5 text-blue-400" /> },
  ];

  return (
    <div className="relative overflow-hidden hero-glow-bg border-b border-blue-900/40 pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl relative z-10">
        
        {/* Main Hero Content */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs sm:text-sm font-semibold tracking-wide shadow-lg">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>OJ PROMOTIONS • BUSINESS & EVENT MANAGEMENT SYSTEM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] font-sans">
            We Bring Your Event To Life <br className="hidden sm:block" />
            <span className="blue-gradient-text">Professionally & Powerfully</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto font-normal leading-relaxed">
            Your single turnkey provider for full event activations, stadium sound systems, modular stage & lighting, high-definition LED screens, electrical installations, AC servicing, and 24/7 technical support.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setActiveTab('booking')}
              className="btn btn-primary text-sm uppercase tracking-wider py-4 px-8 w-full sm:w-auto"
            >
              <Zap className="w-5 h-5 fill-current" />
              <span>Make Service Booking</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={openAppointmentModal}
              className="btn btn-secondary text-sm py-4 px-8 w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>Schedule Consultation</span>
            </button>
          </div>

          {/* Key Value Metrics */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            <div className="p-4 rounded-2xl glass-panel">
              <div className="text-2xl sm:text-3xl font-black text-blue-400">500+</div>
              <div className="text-xs text-slate-400 font-medium">Events & Activations Executed</div>
            </div>
            <div className="p-4 rounded-2xl glass-panel">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">100%</div>
              <div className="text-xs text-slate-400 font-medium">Technical & Power Uptime</div>
            </div>
            <div className="p-4 rounded-2xl glass-panel">
              <div className="text-2xl sm:text-3xl font-black text-blue-300">7 Core</div>
              <div className="text-xs text-slate-400 font-medium">Service Verticals</div>
            </div>
            <div className="p-4 rounded-2xl glass-panel">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">24/7</div>
              <div className="text-xs text-slate-400 font-medium">Emergency Technical Crew</div>
            </div>
          </div>

        </div>

        {/* Quick Category Jump Bar */}
        <div className="mt-14 pt-8 border-t border-blue-900/30">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Explore Our Comprehensive Business & Technical Services
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {serviceShortcuts.map((item) => (
              <button
                key={item.cat}
                onClick={() => {
                  setActiveCategory(item.cat);
                  setActiveTab('services');
                }}
                className="p-3.5 rounded-xl glass-panel hover:glass-panel-glow border border-blue-900/40 hover:border-blue-500/60 flex flex-col items-center text-center gap-2 transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-blue-900/50 group-hover:border-blue-500/60 transition-all">
                  {item.icon}
                </div>
                <span className="text-xs font-semibold text-slate-300 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
