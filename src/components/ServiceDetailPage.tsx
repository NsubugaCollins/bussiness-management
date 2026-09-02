import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Zap, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  PhoneCall, 
  Award,
  Layers
} from 'lucide-react';

export const ServiceDetailPage: React.FC = () => {
  const { selectedServiceForDetail, setActiveTab, openBookingWizardWithService } = useApp();

  // Fallback if no service is selected
  if (!selectedServiceForDetail) {
    return (
      <div className="min-h-screen bg-[#060b14] flex items-center justify-center py-20 px-4">
        <div className="glass-panel p-8 max-w-md text-center space-y-4">
          <p className="text-slate-300 text-sm">No service selected for detail viewing.</p>
          <button
            onClick={() => setActiveTab('services')}
            className="btn btn-primary text-xs uppercase tracking-wider"
          >
            Back to Services Catalog
          </button>
        </div>
      </div>
    );
  }

  const service = selectedServiceForDetail;

  return (
    <div className="min-h-screen bg-[#060b14] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl space-y-8">
        
        {/* Navigation Back Button */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveTab('services')}
            className="btn btn-secondary text-xs"
          >
            <ArrowLeft className="w-4 h-4 text-blue-400" />
            <span>Back to Services Catalog</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 glass-panel px-3.5 py-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Category: <span className="text-white">{service.categoryName}</span></span>
          </div>
        </div>

        {/* Hero Banner Section */}
        <div className="glass-panel-glow p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="badge badge-blue">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{service.categoryName}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {service.name}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {service.shortDesc}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openBookingWizardWithService(service)}
                  className="btn btn-primary text-xs uppercase tracking-wider py-4 px-8"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Book Service Package</span>
                </button>
              </div>
            </div>

            {/* Right Featured Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-blue-900/50 shadow-2xl h-72 sm:h-80 group">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b14] via-transparent to-transparent opacity-60" />
                
                {service.badge && (
                  <span className="absolute top-4 left-4 badge badge-blue uppercase tracking-widest text-xs px-3 py-1.5">
                    {service.badge}
                  </span>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Detailed Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Specifications & Description */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview */}
            <div className="glass-panel p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-400" />
                <span>Detailed Package Overview</span>
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                {service.fullDesc}
              </p>
            </div>

            {/* Included Features & Technical Specifications */}
            <div className="glass-panel p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block">Technical Specifications</span>
                <h3 className="text-xl font-black text-white mt-1">Included Rigging & Equipment Specs</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#0a1220] border border-blue-900/40 p-4 rounded-2xl">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-200 leading-snug">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar CTA & Guarantees */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Direct Booking Card */}
            <div className="glass-panel-glow p-6 space-y-6">
              <div>
                <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest block">Ready to Execute?</span>
                <h3 className="text-lg font-black text-white mt-1">Reserve This Equipment & Crew</h3>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inspected & Certified Safety Gear</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>On-Time Venue Setup Guarantee</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Dedicated Technical Supervisor</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => openBookingWizardWithService(service)}
                  className="w-full btn btn-primary text-xs uppercase tracking-wider py-4"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Book Package Now</span>
                </button>

                <button
                  onClick={() => setActiveTab('appointments')}
                  className="w-full btn btn-secondary text-xs py-3.5"
                >
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span>Schedule Consultation</span>
                </button>
              </div>
            </div>

            {/* Support Note */}
            <div className="glass-panel p-6 text-xs text-slate-400 space-y-2">
              <span className="font-bold text-white uppercase tracking-wider block">Custom Sizing Needed?</span>
              <p className="leading-relaxed">
                Need tailored audio power or custom stage dimensions? Contact our technical directors directly for custom packages.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
