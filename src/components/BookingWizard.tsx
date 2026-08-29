import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceItem, Booking } from '../types';
import confetti from 'canvas-confetti';
import { 
  Zap, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  Building, 
  FileText, 
  ArrowRight, 
  ArrowLeft, 
  Copy, 
  Search, 
  Sparkles,
  DollarSign,
  Clock
} from 'lucide-react';

export const BookingWizard: React.FC = () => {
  const { services, selectedServiceForBooking, addBooking, setActiveTab } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  
  // Selected Services
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);

  // Event Specs
  const [eventType, setEventType] = useState('');
  const [venueLocation, setVenueLocation] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [durationDays, setDurationDays] = useState(1);
  const [customRequirements, setCustomRequirements] = useState('');

  // Customer Contact Info
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');

  // Completed Booking State
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Initialize with pre-selected service if user clicked "Book Now" from service card
  useEffect(() => {
    if (selectedServiceForBooking) {
      if (!selectedServices.some(s => s.id === selectedServiceForBooking.id)) {
        setSelectedServices([selectedServiceForBooking]);
      }
    }
  }, [selectedServiceForBooking]);

  const toggleServiceSelection = (service: ServiceItem) => {
    if (selectedServices.some(s => s.id === service.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Calculate estimated total cost
  const baseCost = selectedServices.reduce((acc, curr) => acc + curr.priceStarting, 0);
  const estimatedCost = baseCost * Math.max(1, durationDays);

  const handleNextStep = () => {
    if (currentStep === 1 && selectedServices.length === 0) {
      alert('Please select at least one service to proceed.');
      return;
    }
    if (currentStep === 2) {
      if (!eventType || !venueLocation || !eventDate) {
        alert('Please fill in your Event Type, Venue Location, and Event Date.');
        return;
      }
    }
    if (currentStep === 3) {
      if (!customerName || !email || !phone) {
        alert('Please provide your Name, Email Address, and Phone Number.');
        return;
      }
    }
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const created = addBooking({
      customerName,
      email,
      phone,
      company: company || undefined,
      services: selectedServices.map(s => ({ id: s.id, name: s.name, category: s.category })),
      eventType,
      venueLocation,
      eventDate,
      durationDays,
      customRequirements: customRequirements || undefined,
      estimatedCost
    });

    setCompletedBooking(created);

    // Trigger confetti celebration!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti effect executed', err);
    }
  };

  const copyReferenceCode = () => {
    if (completedBooking) {
      navigator.clipboard.writeText(completedBooking.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <div className="py-12 bg-[#070e17] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-4 h-4 fill-current" />
            <span>OJ PROMOTIONS • Service Booking Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Book <span className="gold-gradient-text">Professional Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Configure your technical equipment, event management, electrical or AC servicing package in 4 simple steps.
          </p>
        </div>

        {/* Wizard Card Container */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-10 border border-amber-500/20 shadow-2xl relative">
          
          {/* Step Progress Tracker */}
          {!completedBooking && (
            <div className="mb-10">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-800 -z-10"></div>
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-amber-500 transition-all duration-500 -z-10"
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                ></div>

                {[
                  { num: 1, label: 'Select Services' },
                  { num: 2, label: 'Event Details' },
                  { num: 3, label: 'Your Contacts' },
                  { num: 4, label: 'Review & Submit' }
                ].map((st) => (
                  <div key={st.num} className="flex flex-col items-center gap-1.5">
                    <div className={`w-9 h-9 rounded-full font-black text-xs flex items-center justify-center transition-all ${
                      currentStep === st.num 
                        ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-500/20 scale-110' 
                        : currentStep > st.num 
                          ? 'bg-amber-400 text-slate-950' 
                          : 'bg-slate-900 text-slate-400 border border-slate-700'
                    }`}>
                      {currentStep > st.num ? <CheckCircle2 className="w-5 h-5" /> : st.num}
                    </div>
                    <span className={`text-[11px] font-semibold hidden sm:block ${
                      currentStep === st.num ? 'text-amber-400' : 'text-slate-400'
                    }`}>
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1: SELECT SERVICES */}
          {currentStep === 1 && !completedBooking && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-extrabold text-white">Step 1: Choose Required Services</h3>
                <p className="text-xs text-slate-400 mt-1">Click to select one or multiple service packages for your event or facility.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-1">
                {services.map((srv) => {
                  const isSelected = selectedServices.some(s => s.id === srv.id);
                  return (
                    <div
                      key={srv.id}
                      onClick={() => toggleServiceSelection(srv)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex items-start gap-3.5 ${
                        isSelected 
                          ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-500/10' 
                          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        isSelected ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-600 bg-slate-950'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>

                      <div className="flex-1">
                        <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest">{srv.categoryName}</span>
                        <h4 className="text-sm font-bold text-white leading-tight mt-0.5">{srv.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{srv.shortDesc}</p>
                        <div className="mt-2 text-xs font-black text-amber-400">
                          Starting ${srv.priceStarting} <span className="text-[10px] text-slate-400 font-normal">/{srv.unit}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Selected: <strong className="text-amber-400">{selectedServices.length}</strong> service(s)
                </span>
                <button
                  onClick={handleNextStep}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Continue to Event Specs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: EVENT DETAILS */}
          {currentStep === 2 && !completedBooking && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-extrabold text-white">Step 2: Event & Project Specifications</h3>
                <p className="text-xs text-slate-400 mt-1">Provide venue, dates, and technical requirements so we can prepare crew and equipment.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Event / Project Title or Type *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Corporate AGM, Music Festival, HVAC Overhaul"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Venue Name / Address *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KICC Main Auditorium, Nairobi"
                    value={venueLocation}
                    onChange={(e) => setVenueLocation(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-amber-400" />
                    <span>Target Date *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Duration (Days) *</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={durationDays}
                    onChange={(e) => setDurationDays(parseInt(e.target.value) || 1)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>Custom Requirements / Technical Notes (Optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Specify power requirements, stage dimensions, LED wall aspect ratio, sound coverage, etc."
                  value={customRequirements}
                  onChange={(e) => setCustomRequirements(e.target.value)}
                  className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                ></textarea>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold flex items-center gap-2 hover:bg-slate-800"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Continue to Contacts</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CUSTOMER CONTACTS */}
          {currentStep === 3 && !completedBooking && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-extrabold text-white">Step 3: Customer Contact Information</h3>
                <p className="text-xs text-slate-400 mt-1">Provide your direct email and phone number for quote dispatch & provider communication.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Collins Mwangi"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="collins@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+254 700 000 000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-amber-400" />
                    <span>Company / Organization Name (Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. OJ Promotions Ltd"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold flex items-center gap-2 hover:bg-slate-800"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Review Summary</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & SUBMIT */}
          {currentStep === 4 && !completedBooking && (
            <form onSubmit={handleSubmitBooking} className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-extrabold text-white">Step 4: Review Quote & Confirm Booking</h3>
                <p className="text-xs text-slate-400 mt-1">Verify selected services, location, and estimate total before dispatching to OJ PROMOTIONS team.</p>
              </div>

              {/* Summary Box */}
              <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-4">
                
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Selected Services:</span>
                  <div className="mt-2 space-y-2">
                    {selectedServices.map(srv => (
                      <div key={srv.id} className="flex justify-between items-center text-xs">
                        <span className="text-white font-semibold">{srv.name}</span>
                        <span className="text-amber-400 font-bold">${srv.priceStarting}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block">Event Title:</span>
                    <span className="text-white font-semibold">{eventType}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Venue Location:</span>
                    <span className="text-white font-semibold">{venueLocation}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Event Date:</span>
                    <span className="text-white font-semibold">{eventDate} ({durationDays} day(s))</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Contact Person:</span>
                    <span className="text-white font-semibold">{customerName} ({email}, {phone})</span>
                  </div>
                </div>

                {/* Estimate total */}
                <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-slate-400 block">Estimated Baseline Quote</span>
                    <span className="text-xs text-slate-500 font-normal">*Final price confirmed after site assessment</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-amber-400">${estimatedCost}</span>
                  </div>
                </div>

              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold flex items-center gap-2 hover:bg-slate-800"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Edit Details</span>
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/25"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Submit Booking Request</span>
                </button>
              </div>
            </form>
          )}

          {/* COMPLETED BOOKING CONFIRMATION SCREEN */}
          {completedBooking && (
            <div className="text-center py-8 space-y-6 animate-scaleUp">
              <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-500/40">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">Booking Request Submitted Successfully!</span>
                <h3 className="text-3xl font-black text-white mt-1">Thank You, {completedBooking.customerName}</h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto mt-2">
                  Our technical directors at OJ PROMOTIONS have received your booking and will reach out to you via <strong className="text-white">{completedBooking.phone}</strong> or <strong className="text-white">{completedBooking.email}</strong> shortly.
                </p>
              </div>

              {/* Booking Reference Box */}
              <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 max-w-md mx-auto">
                <span className="text-xs text-slate-400 uppercase tracking-widest block font-bold">Your Booking Reference ID</span>
                <div className="flex items-center justify-center gap-3 mt-2">
                  <span className="text-3xl font-black text-amber-400 font-mono tracking-wider">{completedBooking.id}</span>
                  <button
                    onClick={copyReferenceCode}
                    className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                    title="Copy Reference Code"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copiedId && <span className="text-[10px] text-emerald-400 font-bold block mt-1">Copied to clipboard!</span>}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => setActiveTab('tracker')}
                  className="w-full sm:w-auto bg-amber-500 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Track Booking Status</span>
                </button>

                <button
                  onClick={() => {
                    setCompletedBooking(null);
                    setCurrentStep(1);
                    setSelectedServices([]);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800"
                >
                  <span>Book Another Service</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
