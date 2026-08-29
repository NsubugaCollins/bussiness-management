import React from 'react';
import { useApp } from '../context/AppContext';
import { Phone, Mail, MapPin, Zap, Calendar, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab, openAppointmentModal } = useApp();

  return (
    <footer className="bg-[#05090f] border-t border-slate-800/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main CTA Band */}
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-10 border border-amber-500/20 mb-14 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              <span>OJ PROMOTIONS • Ready for Your Next Event?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              We Bring Your Event to Life — <span className="gold-gradient-text">Professionally & Powerfully</span>
            </h3>
            <p className="text-xs text-slate-400 mt-2 max-w-xl">
              From sound and light to electrical power, stage, screens, AC, and 24/7 crew — everything you need, delivered by one trusted team.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('booking')}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Book Services Now</span>
            </button>
            <button
              onClick={openAppointmentModal}
              className="border border-slate-700 hover:border-amber-500/50 text-slate-300 hover:text-white font-bold px-6 py-3.5 rounded-xl text-xs tracking-wide flex items-center gap-2 transition-all"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Schedule Consultation</span>
            </button>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 p-0.5">
                <div className="w-full h-full bg-[#0b1019] rounded-[10px] flex items-center justify-center">
                  <span className="font-black text-lg text-amber-400">OJ</span>
                </div>
              </div>
              <div>
                <div className="font-black text-lg text-white tracking-wider">OJ <span className="text-amber-400">PROMOTIONS</span></div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest">Events & Tech Solutions</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              "We bring your event to life professionally and powerfully." Kenya's premier event production and technical solutions provider.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest mb-4">Our Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                'Event Management & Activation',
                'Sound System Hire',
                'Stage & Lighting',
                'LED Screens & Projectors',
                'Electrical Services',
                'Air Conditioning',
                'Technical Support',
              ].map(item => (
                <li key={item}>
                  <button
                    onClick={() => setActiveTab('services')}
                    className="hover:text-amber-400 transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {([
                { label: 'Book a Service', tab: 'booking' },
                { label: 'Schedule Appointment', action: openAppointmentModal },
                { label: 'Track My Booking', tab: 'tracker' },
                { label: 'Contact Us', tab: 'contact' },
                { label: 'Admin Dashboard', tab: 'admin' },
              ] as { label: string; tab?: string; action?: () => void }[]).map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => {
                      if (link.action) link.action();
                      else if (link.tab) setActiveTab(link.tab as any);
                    }}
                    className="hover:text-amber-400 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest mb-4">Contact OJ PROMOTIONS</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li>
                <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400/70 shrink-0" />
                  <span>+254 700 000 000</span>
                </a>
              </li>
              <li>
                <a href="tel:+254711111111" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400/70 shrink-0" />
                  <span>+254 711 111 111</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@ojpromotions.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                  <Mail className="w-4 h-4 text-amber-400/70 shrink-0" />
                  <span>info@ojpromotions.com</span>
                </a>
              </li>
              <li>
                <a href="mailto:bookings@ojpromotions.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                  <Mail className="w-4 h-4 text-amber-400/70 shrink-0" />
                  <span>bookings@ojpromotions.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400/70 shrink-0 mt-0.5" />
                <span>Industrial Area, Enterprise Road, Nairobi, Kenya</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} OJ PROMOTIONS Ltd. All rights reserved.</span>
          <span className="text-center">
            Professionally crafted for <span className="text-amber-400 font-semibold">OJ PROMOTIONS</span> — Nairobi, Kenya
          </span>
          <span className="text-slate-600">Built with React + TypeScript + Vite</span>
        </div>

      </div>
    </footer>
  );
};
