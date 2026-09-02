import React from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategory } from '../types';
import { 
  Search, 
  CheckCircle2, 
  Zap, 
  Info, 
  X,
  ShieldCheck,
  Clock,
  Wrench,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { 
    services, 
    activeCategory, 
    setActiveCategory, 
    searchQuery, 
    setSearchQuery, 
    openBookingWizardWithService, 
    openServiceDetailPage,
    openAppointmentModal
  } = useApp();

  const categoriesList: { id: ServiceCategory | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All Services', count: services.length },
    { id: 'event-management', label: 'Event Management & Activation', count: services.filter(s => s.category === 'event-management').length },
    { id: 'sound-system', label: 'Sound System Hire', count: services.filter(s => s.category === 'sound-system').length },
    { id: 'stage-lighting', label: 'Stage & Lighting Services', count: services.filter(s => s.category === 'stage-lighting').length },
    { id: 'screens-projector', label: 'Screens & Projectors', count: services.filter(s => s.category === 'screens-projector').length },
    { id: 'electrical', label: 'Electrical Services & Repairs', count: services.filter(s => s.category === 'electrical').length },
    { id: 'air-conditioning', label: 'Air Conditioning Servicing', count: services.filter(s => s.category === 'air-conditioning').length },
    { id: 'technical-support', label: 'Technical & Crew Support', count: services.filter(s => s.category === 'technical-support').length },
  ];

  // Filter logic
  const filteredServices = services.filter((srv) => {
    const matchesCategory = activeCategory === 'all' || srv.category === activeCategory;
    const matchesSearch = 
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 bg-[#060b14] relative" id="services">
      <div className="max-w-7xl">
        
        {/* Executive Header Banner */}
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-10 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="badge badge-blue">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Professional Enterprise Solutions Catalog</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                OJ PROMOTIONS <span className="blue-gradient-text">Technical & Event Services</span>
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Explore our 7 specialized business verticals. Every service package comes with certified safety compliance, professional setup, site testing, and optional 24/7 technical crew standby.
              </p>
            </div>

            {/* Quick Guarantees Box */}
            <div className="lg:col-span-4 bg-[#0a1220] border border-blue-900/40 p-6 rounded-2xl space-y-3">
              <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block">Service Standards</span>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inspected & Certified Audio/Power Gear</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>100% On-Time Setup & Soundcheck</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Licensed Technical Directors & Crew</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar: Search Input */}
        <div className="mb-8">
          <div className="relative w-full max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services by keyword, equipment, specs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input pl-10 pr-10"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-blue-900/30">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'btn-primary font-black scale-105'
                  : 'bg-slate-900/80 text-slate-400 border border-blue-900/40 hover:border-blue-500/50 hover:text-white'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* 3-COLUMN SERVICES GRID */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 glass-panel rounded-2xl">
            <Info className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No matching services found</h3>
            <p className="text-xs text-slate-400 mt-1">Try resetting your search filter or exploring another category.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-4 btn btn-primary text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-2xl overflow-hidden border border-blue-900/40 hover:border-blue-500/60 transition-all duration-300 flex flex-col group hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                {/* Image Cover */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1527] via-transparent to-transparent"></div>
                  
                  {/* Badge */}
                  {service.badge && (
                    <span className="absolute top-3 left-3 badge badge-blue uppercase tracking-wider text-[10px]">
                      {service.badge}
                    </span>
                  )}

                  {/* Starting Price Tag Overlay */}
                  <div className="absolute bottom-3 right-3 bg-[#060b14]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-blue-500/30 text-right">
                    <span className="text-[10px] text-slate-400 block font-semibold">Starting from</span>
                    <span className="text-sm font-black text-blue-400">${service.priceStarting}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-1.5">
                      {service.categoryName}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                      {service.name}
                    </h3>

                    <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    {/* Features list */}
                    <div className="mt-4 space-y-1.5">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-blue-900/30 flex items-center gap-2">
                    <button
                      onClick={() => openBookingWizardWithService(service)}
                      className="flex-1 btn btn-primary py-2.5 px-3 text-xs"
                    >
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>Book Package</span>
                    </button>

                    <button
                      onClick={() => openServiceDetailPage(service)}
                      className="btn btn-secondary py-2.5 px-3 text-xs"
                      title="View Full Specifications"
                    >
                      <Info className="w-4 h-4 text-blue-400" />
                      <span>Specs</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Project / Enterprise Consultation CTA */}
        <div className="mt-14 glass-panel-glow rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block mb-1">Custom Staging or Multi-City Activations?</span>
            <h3 className="text-2xl font-black text-white">Need a Tailored Production Proposal?</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              Our Senior Technical Directors offer complimentary site surveys, custom power load calculations, and tailored event quotes.
            </p>
          </div>

          <button
            onClick={openAppointmentModal}
            className="btn btn-primary text-xs uppercase tracking-wider py-4 px-8 shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Schedule Site Assessment</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
