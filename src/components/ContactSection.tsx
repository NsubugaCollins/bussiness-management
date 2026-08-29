import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Zap, 
  Building,
  Calendar,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

const SERVICE_OPTIONS = [
  'Event Management & Activation',
  'Sound System Hire',
  'Stage & Lighting Services',
  'Screens & Projector Hire',
  'Electrical Installations & Repair',
  'Air Conditioning Installation & Servicing',
  'Technical & Equipment Support',
  'General Inquiry',
];

export const ContactSection: React.FC = () => {
  const { addInquiry, openAppointmentModal } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please complete at least your Name, Email, and Message.');
      return;
    }

    addInquiry({ name, email, phone, serviceCategory, message });
    setSubmitted(true);
    setTimeout(() => {
      setName(''); setEmail(''); setPhone(''); setServiceCategory(''); setMessage('');
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section className="py-16 bg-[#070e17]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
            <MessageSquare className="w-4 h-4" />
            <span>Get In Touch With OJ PROMOTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Let's Bring Your Event to <span className="gold-gradient-text">Life Together</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl mx-auto">
            Whether it's a large-scale concert, a corporate summit, an HVAC installation, or a 24/7 technical crew standby — reach out and our team responds within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Contact Info Panel */}
          <div className="lg:col-span-2 space-y-5">

            {/* Direct Contact Cards */}
            <div className="glass-panel-glow rounded-2xl p-6 border border-amber-500/20 space-y-5">
              <h3 className="text-lg font-extrabold text-white">Direct Contact Lines</h3>

              <a 
                href="tel:+254700000000"
                className="flex items-center gap-4 p-4 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-amber-500/40 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Main Office Line</span>
                  <span className="text-base font-black text-white">+254 700 000 000</span>
                </div>
              </a>

              <a 
                href="tel:+254711111111"
                className="flex items-center gap-4 p-4 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-amber-500/40 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Technical Operations</span>
                  <span className="text-base font-black text-white">+254 711 111 111</span>
                </div>
              </a>

              <a 
                href="mailto:info@ojpromotions.com"
                className="flex items-center gap-4 p-4 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-amber-500/40 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">General Inquiries</span>
                  <span className="text-sm font-black text-white">info@ojpromotions.com</span>
                </div>
              </a>

              <a 
                href="mailto:bookings@ojpromotions.com"
                className="flex items-center gap-4 p-4 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-amber-500/40 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Bookings & Quotes</span>
                  <span className="text-sm font-black text-white">bookings@ojpromotions.com</span>
                </div>
              </a>
            </div>

            {/* Location & Hours */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-0.5">Head Office</span>
                  <span className="text-xs text-slate-400 leading-relaxed">
                    OJ PROMOTIONS Ltd<br />
                    Industrial Area, Enterprise Road<br />
                    Nairobi, Kenya
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">Operating Hours</span>
                  <div className="text-xs text-slate-400 space-y-0.5">
                    <div className="flex justify-between gap-4">
                      <span>Monday – Friday</span>
                      <span className="text-white font-semibold">8:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Saturday</span>
                      <span className="text-white font-semibold">9:00 AM – 4:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Emergency / Events</span>
                      <span className="text-amber-400 font-bold">24 / 7</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule Appointment CTA */}
            <button
              onClick={openAppointmentModal}
              className="w-full glass-panel-glow rounded-2xl p-5 border border-amber-500/30 flex items-center justify-between hover:border-amber-500/60 transition-all group"
            >
              <div className="text-left">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Book a Consultation</span>
                <p className="text-sm font-bold text-white mt-0.5 group-hover:text-amber-300 transition-colors">
                  Schedule a Site Assessment or Strategy Call
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Calendar className="w-5 h-5 text-slate-950" />
              </div>
            </button>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-amber-500/20">
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/15 rounded-full flex items-center justify-center border border-emerald-500/40 text-emerald-400 animate-pulse-slow">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">Message Sent!</h3>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Thank you, <strong className="text-white">{name}</strong>! Our team will respond to you at <strong className="text-amber-400">{email}</strong> within 2 business hours.
                  </p>
                  <span className="text-[10px] text-slate-500">This form will reset in 5 seconds...</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Send Us a Message</h3>
                    <p className="text-xs text-slate-400 mt-1">Fill in the form below and our team will get back to you promptly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Collins Mwangi"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+254 700 000 000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Service of Interest</label>
                    <select
                      value={serviceCategory}
                      onChange={(e) => setServiceCategory(e.target.value)}
                      className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      <option value="">Select a service category (optional)</option>
                      {SERVICE_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Your Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Describe your project, event specifications, or ask a technical question..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-4 rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.02]"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message to OJ PROMOTIONS</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
