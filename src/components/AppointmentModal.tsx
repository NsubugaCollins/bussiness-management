import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MeetingType } from '../types';
import { 
  X, 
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
  ArrowRight 
} from 'lucide-react';

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
];

export const AppointmentModal: React.FC = () => {
  const { isAppointmentModalOpen, closeAppointmentModal, addAppointment } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('');
  const [meetingType, setMeetingType] = useState<MeetingType>('Phone Call');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  const resetForm = () => {
    setCustomerName(''); setEmail(''); setPhone('');
    setPreferredDate(''); setPreferredTimeSlot('');
    setMeetingType('Phone Call'); setTopic(''); setNotes('');
    setSubmitted(false); setSubmittedId('');
  };

  const handleClose = () => {
    closeAppointmentModal();
    setTimeout(resetForm, 300);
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
  };

  if (!isAppointmentModalOpen) return null;

  const meetingTypeOptions: { type: MeetingType; icon: React.ReactNode; desc: string }[] = [
    { type: 'Phone Call', icon: <Phone className="w-4 h-4" />, desc: 'Quick 30-60 min call' },
    { type: 'Video Consultation', icon: <Video className="w-4 h-4" />, desc: 'Virtual walkthrough' },
    { type: 'On-Site Assessment', icon: <MapPin className="w-4 h-4" />, desc: 'Venue technical visit' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0d1421] border border-slate-700 rounded-3xl max-w-xl w-full relative max-h-[90vh] overflow-y-auto shadow-2xl">

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white z-10 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-[11px] font-bold uppercase tracking-widest mb-3">
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Consultation Appointment</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">Book a Provider Meeting</h3>
              <p className="text-xs text-slate-400 mt-1">
                Our technical directors will discuss your project requirements and provide a detailed site-specific quote.
              </p>
            </div>

            {/* Meeting Type Selector */}
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Consultation Format *</label>
              <div className="grid grid-cols-3 gap-2.5">
                {meetingTypeOptions.map((opt) => (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => setMeetingType(opt.type)}
                    className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition-all text-xs ${
                      meetingType === opt.type
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    {opt.icon}
                    <span className="font-bold leading-tight">{opt.type}</span>
                    <span className="text-[10px] text-slate-500">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Preferred Date *</span>
                </label>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Preferred Time Slot *</span>
                </label>
                <select
                  required
                  value={preferredTimeSlot}
                  onChange={(e) => setPreferredTimeSlot(e.target.value)}
                  className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="">Select a time slot...</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Topic */}
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-400" />
                <span>Consultation Topic / Service of Interest *</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Concert Sound & Lighting Setup for 5,000 Pax Event"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Collins Mwangi"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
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
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Email Address *</span>
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">Additional Notes (Optional)</label>
              <textarea
                rows={2}
                placeholder="Any specific questions or details to share before the meeting..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#0e1624] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-4 rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.02]"
            >
              <Calendar className="w-5 h-5" />
              <span>Confirm Appointment Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          // Success screen
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 animate-pulse-slow">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Appointment Scheduled!</span>
              <h3 className="text-2xl font-black text-white mt-1">See You Soon, {customerName}!</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-2">
                Your <strong className="text-white">{meetingType}</strong> appointment on <strong className="text-amber-400">{preferredDate}</strong> at <strong className="text-amber-400">{preferredTimeSlot}</strong> has been requested. Our team will confirm via <strong className="text-white">{email}</strong>.
              </p>
            </div>

            <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Appointment Reference</span>
              <p className="text-2xl font-black text-amber-400 font-mono mt-1">{submittedId}</p>
              <p className="text-[11px] text-slate-400 mt-1">Save this for future reference</p>
            </div>

            <button
              onClick={handleClose}
              className="w-full bg-amber-500 text-slate-950 font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
            >
              Close & Return to App
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
