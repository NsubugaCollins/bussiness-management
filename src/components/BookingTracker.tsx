import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Booking, BookingStatus } from '../types';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  XCircle, 
  Loader2, 
  Zap, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  Building,
  ArrowRight
} from 'lucide-react';

const STATUS_STEPS: BookingStatus[] = ['Pending Review', 'Confirmed', 'In Progress', 'Completed'];

const statusConfig: Record<BookingStatus, { color: string; bg: string; border: string; icon: React.ReactNode }> = {
  'Pending Review': { 
    color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/40',
    icon: <Clock className="w-4 h-4" />
  },
  'Confirmed': { 
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/40',
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  'In Progress': { 
    color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/40',
    icon: <Loader2 className="w-4 h-4 animate-spin" />
  },
  'Completed': { 
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/40',
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  'Cancelled': { 
    color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/40',
    icon: <XCircle className="w-4 h-4" />
  }
};

export const BookingTracker: React.FC = () => {
  const { findBookingById, setActiveTab } = useApp();
  const [query, setQuery] = useState('');
  const [foundBooking, setFoundBooking] = useState<Booking | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setHasSearched(true);
    const result = findBookingById(query.trim());
    if (result) {
      setFoundBooking(result);
      setNotFound(false);
    } else {
      setFoundBooking(null);
      setNotFound(true);
    }
  };

  const currentStatusIndex = foundBooking && foundBooking.status !== 'Cancelled'
    ? STATUS_STEPS.indexOf(foundBooking.status)
    : -1;

  return (
    <section className="py-16 bg-[#070e17] min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Search className="w-4 h-4" />
            <span>Booking Status Tracker</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Track Your <span className="gold-gradient-text">OJ PROMOTIONS</span> Booking
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto">
            Enter your booking reference ID (e.g. <strong className="text-amber-400">OJ-9821</strong>) or the email address used during booking.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-amber-500/20 mb-8">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Booking ID or Email Address..."
                className="w-full bg-[#0e1624] border border-slate-700 rounded-xl pl-10 pr-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm uppercase tracking-wider flex items-center gap-2 transition-all hover:scale-105 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:block">Track</span>
            </button>
          </div>
          <p className="text-[10px] text-slate-500 mt-3 flex items-center gap-1.5">
            <AlertCircle className="w-3 h-3" />
            <span>Try demo booking IDs: <strong className="text-amber-400 cursor-pointer" onClick={() => setQuery('OJ-9821')}>OJ-9821</strong>, <strong className="text-amber-400 cursor-pointer" onClick={() => setQuery('OJ-8430')}>OJ-8430</strong>, or <strong className="text-amber-400 cursor-pointer" onClick={() => setQuery('OJ-7104')}>OJ-7104</strong></span>
          </p>
        </form>

        {/* Not Found */}
        {notFound && (
          <div className="glass-panel rounded-2xl p-8 border border-red-500/30 text-center space-y-3">
            <XCircle className="w-12 h-12 text-red-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Booking Not Found</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              We couldn't locate a booking matching "<strong className="text-red-400">{query}</strong>". Please double-check your reference ID or contact us directly.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('booking')}
                className="bg-amber-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase"
              >
                Make a New Booking
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className="border border-slate-700 text-slate-300 font-bold px-5 py-2.5 rounded-xl text-xs uppercase"
              >
                Contact Support
              </button>
            </div>
          </div>
        )}

        {/* Found Booking Result */}
        {foundBooking && (
          <div className="space-y-5 animate-fadeIn">

            {/* Status Badge & Overview */}
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-amber-500/20">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Booking Reference</span>
                  <h3 className="text-3xl font-black text-amber-400 font-mono">{foundBooking.id}</h3>
                  <span className="text-xs text-slate-400 mt-1 block">Created: {foundBooking.createdAt}</span>
                </div>

                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${
                  statusConfig[foundBooking.status].bg
                } ${statusConfig[foundBooking.status].border} ${statusConfig[foundBooking.status].color}`}>
                  {statusConfig[foundBooking.status].icon}
                  <span>{foundBooking.status}</span>
                </div>
              </div>

              {/* Progress Track */}
              {foundBooking.status !== 'Cancelled' && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3 relative">
                    <div className="absolute left-0 right-0 top-4 h-1 bg-slate-800 -z-10"></div>
                    <div
                      className="absolute left-0 top-4 h-1 bg-amber-500 transition-all duration-700 -z-10"
                      style={{ width: `${(currentStatusIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
                    ></div>

                    {STATUS_STEPS.map((step, idx) => (
                      <div key={step} className="flex flex-col items-center gap-2 z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          idx <= currentStatusIndex
                            ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                            : 'bg-slate-900 text-slate-500 border border-slate-700'
                        }`}>
                          {idx < currentStatusIndex ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>
                        <span className={`text-[10px] text-center font-semibold hidden sm:block ${
                          idx <= currentStatusIndex ? 'text-amber-400' : 'text-slate-500'
                        }`}>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Event Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block font-bold uppercase tracking-wide mb-1.5 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-400" /> Event / Project
                  </span>
                  <span className="text-white font-semibold">{foundBooking.eventType}</span>
                </div>
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block font-bold uppercase tracking-wide mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> Venue Location
                  </span>
                  <span className="text-white font-semibold">{foundBooking.venueLocation}</span>
                </div>
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block font-bold uppercase tracking-wide mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> Event Date
                  </span>
                  <span className="text-white font-semibold">{foundBooking.eventDate} ({foundBooking.durationDays} day(s))</span>
                </div>
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block font-bold uppercase tracking-wide mb-1.5">Services Booked</span>
                  <div className="space-y-0.5">
                    {foundBooking.services.map(srv => (
                      <div key={srv.id} className="text-white font-semibold truncate">{srv.name}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>{foundBooking.customerName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{foundBooking.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>{foundBooking.email}</span>
                </div>
                {foundBooking.assignedEngineer && (
                  <div className="flex items-center gap-1.5 text-cyan-300">
                    <Building className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Assigned: {foundBooking.assignedEngineer}</span>
                  </div>
                )}
              </div>

              {/* Estimated Cost */}
              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold">Estimated Package Value</span>
                <span className="text-2xl font-black text-amber-400">${foundBooking.estimatedCost.toLocaleString()}</span>
              </div>
            </div>

            {/* Support CTA */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white">Need to modify or have questions about this booking?</h4>
                <p className="text-xs text-slate-400 mt-0.5">Contact our technical directors at +254 700 000 000 or info@ojpromotions.com</p>
              </div>
              <button
                onClick={() => setActiveTab('contact')}
                className="shrink-0 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase flex items-center gap-2"
              >
                <span>Contact Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
