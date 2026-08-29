import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Booking, BookingStatus, Appointment, AppointmentStatus } from '../types';
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  Users,
  TrendingUp,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Loader2,
  AlertCircle,
  ChevronDown,
  DollarSign,
  Activity,
  Filter,
  Phone,
  Mail
} from 'lucide-react';

type AdminTab = 'overview' | 'bookings' | 'appointments';

const BOOKING_STATUSES: BookingStatus[] = ['Pending Review', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
const APPOINTMENT_STATUSES: AppointmentStatus[] = ['Pending', 'Scheduled', 'Completed', 'Cancelled'];

const statusStyles: Record<string, string> = {
  'Pending Review': 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'Confirmed':      'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  'In Progress':    'bg-purple-500/10 text-purple-400 border-purple-500/30',
  'Completed':      'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Cancelled':      'bg-red-500/10 text-red-400 border-red-500/30',
  'Scheduled':      'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  'Pending':        'bg-amber-500/10 text-amber-400 border-amber-500/30',
};

export const AdminDashboard: React.FC = () => {
  const { bookings, appointments, updateBookingStatus, updateAppointmentStatus } = useApp();
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [searchBookings, setSearchBookings] = useState('');
  const [filterStatus, setFilterStatus] = useState<BookingStatus | 'All'>('All');
  const [selectedBookingForUpdate, setSelectedBookingForUpdate] = useState<string | null>(null);
  const [newEngineer, setNewEngineer] = useState('');

  // Stats
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status === 'Pending Review').length;
  const activeBookings = bookings.filter(b => b.status === 'In Progress').length;
  const totalRevenuePipeline = bookings
    .filter(b => b.status !== 'Cancelled')
    .reduce((acc, b) => acc + b.estimatedCost, 0);

  const pendingAppointments = appointments.filter(a => a.status === 'Pending' || a.status === 'Scheduled').length;

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.customerName.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.email.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.id.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.phone.includes(searchBookings);
    const matchesFilter = filterStatus === 'All' || b.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="py-10 bg-[#070e17] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Provider Admin Portal</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">OJ PROMOTIONS <span className="gold-gradient-text">Management Desk</span></h2>
            <p className="text-xs text-slate-400 mt-1">Manage bookings, consultations, and operational data in one place.</p>
          </div>
        </div>

        {/* Admin Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 w-fit mb-8">
          {([
            { id: 'overview', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'bookings', label: 'Manage Bookings', icon: <ClipboardList className="w-4 h-4" /> },
            { id: 'appointments', label: 'Appointments', icon: <Calendar className="w-4 h-4" /> },
          ] as { id: AdminTab; label: string; icon: React.ReactNode }[]).map(t => (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                adminTab === t.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t.icon}
              <span className="hidden sm:block">{t.label}</span>
            </button>
          ))}
        </div>

        {/* ===== OVERVIEW TAB ===== */}
        {adminTab === 'overview' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  label: 'Total Bookings', value: totalBookings, 
                  icon: <ClipboardList className="w-5 h-5 text-amber-400" />, 
                  color: 'from-amber-500/15 to-amber-500/5', 
                  border: 'border-amber-500/20' 
                },
                { 
                  label: 'Pending Review', value: pendingBookings, 
                  icon: <Clock className="w-5 h-5 text-orange-400" />, 
                  color: 'from-orange-500/15 to-orange-500/5', 
                  border: 'border-orange-500/20' 
                },
                { 
                  label: 'Active On-Site Jobs', value: activeBookings, 
                  icon: <Activity className="w-5 h-5 text-purple-400" />, 
                  color: 'from-purple-500/15 to-purple-500/5', 
                  border: 'border-purple-500/20' 
                },
                { 
                  label: 'Revenue Pipeline', value: `$${totalRevenuePipeline.toLocaleString()}`, 
                  icon: <DollarSign className="w-5 h-5 text-emerald-400" />, 
                  color: 'from-emerald-500/15 to-emerald-500/5', 
                  border: 'border-emerald-500/20' 
                },
              ].map((card) => (
                <div key={card.label} className={`glass-panel rounded-2xl p-5 border ${card.border} bg-gradient-to-br ${card.color}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">{card.icon}</div>
                    <TrendingUp className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white">{card.value}</div>
                  <div className="text-xs text-slate-400 font-semibold mt-0.5">{card.label}</div>
                </div>
              ))}
            </div>

            {/* Pending Appointments Alert */}
            {pendingAppointments > 0 && (
              <div className="glass-panel rounded-2xl p-5 border border-amber-500/30 bg-amber-500/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-white">{pendingAppointments} consultation appointment(s) awaiting confirmation</span>
                    <p className="text-xs text-slate-400">Review and confirm or reschedule client consultations.</p>
                  </div>
                </div>
                <button
                  onClick={() => setAdminTab('appointments')}
                  className="shrink-0 bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Review Now
                </button>
              </div>
            )}

            {/* Recent Bookings Summary */}
            <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                <h3 className="text-base font-extrabold text-white">Recent Booking Activity</h3>
                <button
                  onClick={() => setAdminTab('bookings')}
                  className="text-xs text-amber-400 font-bold hover:text-amber-300"
                >
                  View All →
                </button>
              </div>
              <div className="divide-y divide-slate-800/80">
                {bookings.slice(0, 4).map((booking) => (
                  <div key={booking.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-900/40 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-amber-400 font-mono">{booking.id}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusStyles[booking.status]}`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white mt-0.5">{booking.customerName}</p>
                      <p className="text-xs text-slate-400">{booking.eventType}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-amber-400">${booking.estimatedCost.toLocaleString()}</span>
                      <p className="text-[10px] text-slate-500 mt-0.5">{booking.eventDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== BOOKINGS MANAGEMENT TAB ===== */}
        {adminTab === 'bookings' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, email, phone, or booking ID..."
                  value={searchBookings}
                  onChange={(e) => setSearchBookings(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="relative">
                <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as BookingStatus | 'All')}
                  className="bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 appearance-none"
                >
                  <option value="All">All Statuses</option>
                  {BOOKING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
              {filteredBookings.length === 0 ? (
                <div className="glass-panel rounded-2xl p-10 text-center border border-slate-800">
                  <ClipboardList className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400 font-semibold">No bookings match your filters.</p>
                </div>
              ) : (
                filteredBookings.map((booking) => (
                  <div key={booking.id} className="glass-panel rounded-2xl border border-slate-800 hover:border-slate-700 transition-all overflow-hidden">
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-black text-amber-400 font-mono text-base">{booking.id}</span>
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusStyles[booking.status]}`}>
                              {booking.status}
                            </span>
                            <span className="text-[10px] text-slate-500 font-semibold">Created: {booking.createdAt}</span>
                          </div>

                          <h3 className="text-base font-extrabold text-white">{booking.customerName}</h3>
                          {booking.company && <p className="text-xs text-slate-400">{booking.company}</p>}
                          
                          <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-400">
                            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {booking.email}</span>
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {booking.phone}</span>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {booking.services.map(srv => (
                              <span key={srv.id} className="text-[10px] bg-slate-900 text-slate-300 border border-slate-800 rounded-md px-2 py-1 font-semibold">
                                {srv.name}
                              </span>
                            ))}
                          </div>

                          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                            <span>📍 {booking.venueLocation}</span>
                            <span>📅 {booking.eventDate} ({booking.durationDays} day(s))</span>
                            {booking.assignedEngineer && (
                              <span className="text-cyan-400">👷 {booking.assignedEngineer}</span>
                            )}
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-2xl font-black text-amber-400">${booking.estimatedCost.toLocaleString()}</div>
                          <span className="text-[10px] text-slate-500">Est. Quote Value</span>
                        </div>
                      </div>

                      {/* Status Update Controls */}
                      <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
                        <div className="flex items-center gap-2 flex-1">
                          <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Update Status:</span>
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value as BookingStatus)}
                            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            {BOOKING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>

                        <div className="flex items-center gap-2 flex-1">
                          <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Engineer:</span>
                          <input
                            type="text"
                            placeholder={booking.assignedEngineer || "Assign lead engineer..."}
                            defaultValue={booking.assignedEngineer || ''}
                            onBlur={(e) => {
                              if (e.target.value !== (booking.assignedEngineer || '')) {
                                updateBookingStatus(booking.id, booking.status, e.target.value);
                              }
                            }}
                            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 placeholder-slate-600"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ===== APPOINTMENTS TAB ===== */}
        {adminTab === 'appointments' && (
          <div className="space-y-4">
            {appointments.length === 0 ? (
              <div className="glass-panel rounded-2xl p-10 text-center border border-slate-800">
                <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 font-semibold">No appointments scheduled yet.</p>
              </div>
            ) : (
              appointments.map((apt) => (
                <div key={apt.id} className="glass-panel rounded-2xl border border-slate-800 p-5 sm:p-6 hover:border-slate-700 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="font-black text-amber-400 font-mono">{apt.id}</span>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusStyles[apt.status]}`}>
                          {apt.status}
                        </span>
                        <span className="text-[10px] text-slate-500 font-semibold">Created: {apt.createdAt}</span>
                      </div>

                      <h3 className="text-base font-extrabold text-white">{apt.customerName}</h3>
                      
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {apt.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {apt.phone}</span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-300">
                        <span>📅 {apt.preferredDate}</span>
                        <span>⏰ {apt.preferredTimeSlot}</span>
                        <span>🔗 {apt.meetingType}</span>
                      </div>

                      <div className="mt-2">
                        <p className="text-xs text-amber-400 font-semibold">Topic: {apt.topic}</p>
                        {apt.notes && <p className="text-xs text-slate-400 mt-0.5">{apt.notes}</p>}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5">Update Status</label>
                      <select
                        value={apt.status}
                        onChange={(e) => updateAppointmentStatus(apt.id, e.target.value as AppointmentStatus)}
                        className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                      >
                        {APPOINTMENT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
