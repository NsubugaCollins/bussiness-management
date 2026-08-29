import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategory, ServiceItem } from '../types';
import { 
  Search, 
  CheckCircle2, 
  Zap, 
  Calendar, 
  Info, 
  SlidersHorizontal,
  Volume2,
  Tv,
  Layers,
  Power,
  Wind,
  Wrench,
  Megaphone,
  ArrowRight,
  X
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { 
    services, 
    activeCategory, 
    setActiveCategory, 
    searchQuery, 
    setSearchQuery, 
    openBookingWizardWithService, 
    openAppointmentModal 
  } = useApp();

  const [selectedDetailService, setSelectedDetailService] = useState<ServiceItem | null>(null);

  const categoriesList: { id: ServiceCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'event-management', label: 'Event Management & Activation' },
    { id: 'sound-system', label: 'Sound System Hire' },
    { id: 'stage-lighting', label: 'Stage & Lighting' },
    { id: 'screens-projector', label: 'Screens & Projectors' },
    { id: 'electrical', label: 'Electrical Services & Repairs' },
    { id: 'air-conditioning', label: 'Air Conditioning Servicing' },
    { id: 'technical-support', label: 'Technical & Crew Support' },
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
    <section className="py-16 bg-[#070e17] relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-amber-400 text-xs font-extrabold uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              <span>Full Service Solutions Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              OJ PROMOTIONS <span className="gold-gradient-text">Services & Equipment</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Select from our 7 specialized business verticals. Every booking comes with professional installation, testing, and optional 24/7 technical crew standby.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services or equipment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0e1624] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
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
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10 border-b border-slate-800/80">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black scale-105'
                  : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 glass-panel rounded-2xl border border-slate-800">
            <Info className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No matching services found</h3>
            <p className="text-xs text-slate-400 mt-1">Try resetting your search filter or exploring another category.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col group hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10"
              >
                {/* Image Cover */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121723] via-transparent to-transparent"></div>
                  
                  {/* Badge */}
                  {service.badge && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                      {service.badge}
                    </span>
                  )}
                  
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 text-xs font-black px-3 py-1 rounded-lg">
                    From ${service.priceStarting} <span className="text-[10px] text-slate-300 font-normal">/{service.unit}</span>
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-amber-400 uppercase tracking-widest mb-1.5">
                      {service.categoryName}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                      {service.name}
                    </h3>

                    <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    {/* Features list */}
                    <div className="mt-4 space-y-1.5">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2">
                    <button
                      onClick={() => openBookingWizardWithService(service)}
                      className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
                    >
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>Book Now</span>
                    </button>

                    <button
                      onClick={() => setSelectedDetailService(service)}
                      className="p-2.5 rounded-xl border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white bg-slate-900/60"
                      title="View Details"
                    >
                      <Info className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Service Full Specs Modal */}
      {selectedDetailService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e1624] border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto animate-scaleUp">
            <button
              onClick={() => setSelectedDetailService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <span>{selectedDetailService.categoryName}</span>
            </div>

            <h3 className="text-2xl font-extrabold text-white">{selectedDetailService.name}</h3>

            <div className="rounded-2xl overflow-hidden h-56 relative border border-slate-800">
              <img src={selectedDetailService.image} alt={selectedDetailService.name} className="w-full h-full object-cover" />
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{selectedDetailService.fullDesc}</p>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Included Technical Specifications & Features:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedDetailService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Baseline Package Rate</span>
                <span className="text-2xl font-black text-amber-400">${selectedDetailService.priceStarting}</span>
                <span className="text-xs text-slate-400"> /{selectedDetailService.unit}</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    const srv = selectedDetailService;
                    setSelectedDetailService(null);
                    openBookingWizardWithService(srv);
                  }}
                  className="flex-1 sm:flex-initial bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Book Service Package</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
