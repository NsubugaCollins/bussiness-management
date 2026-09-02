import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MeetingType } from '../types';
import { 
  Calendar, 
  Clock, 
  Phone, 
  Video, 
  MapPin, 
  User, 
  Mail, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Headphones,
  CalendarCheck2
} from 'lucide-react';

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
];

export const AppointmentPage: React.FC = () => {
  const { addAppointment, setActiveTab } = useApp();

  const getTomorrowDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTomorrowDate);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[0]);
  const [meetingType, setMeetingType] = useState<MeetingType>('Phone Call');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  const resetForm = () => {
    setCustomerName(''); 
    setEmail(''); 
    setPhone('');
    setPreferredDate(getTomorrowDate()); 
    setPreferredTimeSlot(TIME_SLOTS[0]);
    setMeetingType('Phone Call'); 
    setTopic(''); 
    setNotes('');
    setSubmitted(false); 
    setSubmittedId('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone || !preferredDate || !preferredTimeSlot || !topic) {
      alert('Please complete all required fields.');
      return;
    }

    const created = addAppointment({
      customerName,
      email,
      phone,
      preferredDate,
      preferredTimeSlot,
      meetingType,
      topic,
      notes: notes || undefined,
    });

    setSubmittedId(created.id);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const meetingTypeOptions: { type: MeetingType; icon: React.ReactNode; desc: string }[] = [
    { type: 'Phone Call', icon: <Phone className="w-5 h-5 text-blue-400" />, desc: 'Quick 30-60 min technical call' },
    { type: 'Video Consultation', icon: <Video className="w-5 h-5 text-blue-400" />, desc: 'Virtual walkthrough & project scope' },
    { type: 'On-Site Assessment', icon: <MapPin className="w-5 h-5 text-blue-400" />, desc: 'Venue & site technical visit' },
  ];

  const PRESET_TOPICS = [
    'Concert Sound & Stage Setup',
    'HVAC / AC Unit Installation',
    'Electrical Power & Generator Audit',
    'Event Equipment Rental Quote'
  ];

  return (
    <div className="min-h-screen bg-[#060b14] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl space-y-10">
        
        {/* Page Hero Header */}
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="badge badge-blue">
              <CalendarCheck2 className="w-4 h-4" />
              <span>Technical Consultation Booking</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Schedule an Expert <span className="blue-gradient-text">Consultation</span>
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Connect directly with OJ PROMOTIONS senior engineers and technical directors. We analyze venue specifications, power load calculations, HVAC sizing, and event logistics to ensure flawless execution.
            </p>
          </div>
        </div>

        {submitted ? (
          /* Confirmation View */
          <div className="max-w-2xl mx-auto glass-panel-glow rounded-3xl p-8 sm:p-12 text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block">Appointment Confirmed</span>
              <h2 className="text-3xl font-black text-white">We're Ready For You, {customerName}!</h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto pt-2 leading-relaxed">
                Your <strong className="text-white">{meetingType}</strong> consultation has been scheduled for <strong className="text-blue-400">{preferredDate}</strong> during the <strong className="text-blue-400">{preferredTimeSlot}</strong> slot.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-2 max-w-md mx-auto border border-blue-500/40">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-extrabold block">Appointment Tracking ID</span>
              <p className="text-3xl font-black text-blue-400 font-mono tracking-wider">{submittedId}</p>
              <p className="text-xs text-slate-400">Confirmation email sent to <span className="text-white font-semibold">{email}</span></p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={resetForm}
                className="btn btn-secondary text-xs uppercase tracking-wider px-6 py-3.5"
              >
                Schedule Another Meeting
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className="btn btn-primary text-xs uppercase tracking-wider px-6 py-3.5"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        ) : (
          /* Form Page Layout (2 Columns) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  <span>Why Schedule a Session?</span>
                </h3>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3.5 text-xs text-slate-300">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 text-blue-400 font-bold">
                      1
                    </div>
                    <div>
                      <strong className="text-white block text-sm mb-0.5">Custom Site & Capacity Audit</strong>
                      Receive precise equipment recommendations matching your venue dimensions and audience count.
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5 text-xs text-slate-300">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 text-blue-400 font-bold">
                      2
                    </div>
                    <div>
                      <strong className="text-white block text-sm mb-0.5">Direct Pricing & Discounts</strong>
                      Lock in bundled rates for multi-day events, stage rigs, generator support, and HVAC installations.
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5 text-xs text-slate-300">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 text-blue-400 font-bold">
                      3
                    </div>
                    <div>
                      <strong className="text-white block text-sm mb-0.5">Guaranteed Technical Support</strong>
                      Every booked session assigns a dedicated technical supervisor to oversee setup and safety checks.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Direct Support Card */}
              <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Need Urgent Consultation?</h4>
                    <p className="text-xs text-slate-400">Speak directly with operations hotline</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-blue-900/30 space-y-2 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>+254 700 000 000 (24/7 Dispatch)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>consultation@ojpromotions.com</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 sm:p-10 space-y-8">
              
              <div>
                <h2 className="text-2xl font-black text-white">Appointment Details</h2>
                <p className="text-xs text-slate-400 mt-1">Fill out your preferred date, format, and project topic to get scheduled.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Consultation Format */}
                <div>
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
                    1. Choose Consultation Format *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {meetingTypeOptions.map((opt) => (
                      <button
                        key={opt.type}
                        type="button"
                        onClick={() => setMeetingType(opt.type)}
                        className={`p-4 rounded-2xl border text-left flex flex-col justify-between gap-3 transition-all ${
                          meetingType === opt.type
                            ? 'bg-blue-500/15 border-blue-500 text-blue-300 shadow-lg shadow-blue-500/10'
                            : 'bg-[#0a1220] border-blue-900/40 text-slate-400 hover:border-blue-500/50'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          {opt.icon}
                          {meetingType === opt.type && (
                            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                          )}
                        </div>
                        <div>
                          <span className="font-bold text-sm block text-white">{opt.type}</span>
                          <span className="text-[11px] text-slate-400 mt-0.5 block leading-tight">{opt.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label flex items-center gap-1.5 uppercase">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="form-input font-medium"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label flex items-center gap-1.5 uppercase">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span>Preferred Time Slot *</span>
                    </label>
                    <select
                      value={preferredTimeSlot}
                      onChange={(e) => setPreferredTimeSlot(e.target.value)}
                      className="form-select font-medium"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Topic Selection */}
                <div className="form-group">
                  <label className="form-label flex items-center gap-1.5 uppercase">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span>Project Topic / Service Required *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stage Sound & Lighting Setup for 5,000 Capacity Event"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="form-input font-medium mb-2"
                  />
                  <div className="flex flex-wrap gap-2">
                    {PRESET_TOPICS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTopic(preset)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                          topic === preset 
                            ? 'bg-blue-500/20 border-blue-500 text-blue-300 font-bold' 
                            : 'bg-slate-900 border-blue-900/40 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        + {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4 pt-2 border-t border-blue-900/30">
                  <h3 className="text-xs font-extrabold text-blue-400 uppercase tracking-widest">Client Contact Information</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label flex items-center gap-1.5 uppercase">
                        <User className="w-3.5 h-3.5 text-blue-400" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jane Doe"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="form-input font-medium"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label flex items-center gap-1.5 uppercase">
                        <Phone className="w-3.5 h-3.5 text-blue-400" />
                        <span>Phone Number *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+254 700 000 000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="form-input font-medium"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label flex items-center gap-1.5 uppercase">
                      <Mail className="w-3.5 h-3.5 text-blue-400" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="janedoe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input font-medium"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label uppercase">Additional Notes (Optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Share venue location, power load requirements, or special instructions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="form-textarea font-medium resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn btn-primary text-sm uppercase tracking-wider py-4"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Confirm & Reserve Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </form>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
