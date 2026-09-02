import React, { useState } from 'react';
import { Booking, BookingStatus } from '../../types';
import { Search, Filter, ClipboardList, Mail, Phone } from 'lucide-react';

const BOOKING_STATUSES: BookingStatus[] = [
  'Pending Review',
  'Confirmed',
  'In Progress',
  'Completed',
  'Cancelled',
];

interface AdminBookingsProps {
  bookings: Booking[];
  statusStyles: Record<string, string>;
  onUpdateStatus: (id: string, status: BookingStatus, engineer?: string) => void;
}

export const AdminBookings: React.FC<AdminBookingsProps> = ({
  bookings,
  statusStyles,
  onUpdateStatus,
}) => {
  const [searchBookings, setSearchBookings] = useState('');
  const [filterStatus, setFilterStatus] = useState<BookingStatus | 'All'>('All');

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.customerName.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.email.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.id.toLowerCase().includes(searchBookings.toLowerCase()) ||
      b.phone.includes(searchBookings);
    const matchesFilter = filterStatus === 'All' || b.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Search & Filter Header Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, phone, or booking ID..."
            value={searchBookings}
            onChange={(e) => setSearchBookings(e.target.value)}
            className="form-input pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as BookingStatus | 'All')}
            className="form-select pl-9 appearance-none"
          >
            <option value="All">All Statuses</option>
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <ClipboardList className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 font-semibold">No bookings match your search filters.</p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="glass-panel rounded-2xl border border-blue-900/30 hover:border-blue-500/40 transition-all overflow-hidden"
            >
              <div className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-black text-blue-400 font-mono text-base">{booking.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          statusStyles[booking.status] || ''
                        }`}
                      >
                        {booking.status}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">
                        Created: {booking.createdAt}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-white">{booking.customerName}</h3>
                    {booking.company && <p className="text-xs text-slate-400">{booking.company}</p>}

                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-blue-400" /> {booking.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-blue-400" /> {booking.phone}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {booking.services.map((srv) => (
                        <span
                          key={srv.id}
                          className="text-[10px] bg-slate-900 text-slate-300 border border-blue-900/30 rounded-md px-2 py-1 font-semibold"
                        >
                          {srv.name}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                      <span>📍 {booking.venueLocation}</span>
                      <span>
                        📅 {booking.eventDate} ({booking.durationDays} day(s))
                      </span>
                      {booking.assignedEngineer && (
                        <span className="text-blue-300 font-medium">👷 Engineer: {booking.assignedEngineer}</span>
                      )}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-2xl font-black text-blue-400">
                      ${booking.estimatedCost.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Est. Quote Value</span>
                  </div>
                </div>

                {/* Status & Engineer Assignment Controls */}
                <div className="mt-5 pt-4 border-t border-blue-900/30 flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Update Status:</span>
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        onUpdateStatus(booking.id, e.target.value as BookingStatus, booking.assignedEngineer)
                      }
                      className="form-select flex-1 py-1.5 text-xs"
                    >
                      {BOOKING_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Lead Engineer:</span>
                    <input
                      type="text"
                      placeholder={booking.assignedEngineer || 'Assign engineer name...'}
                      defaultValue={booking.assignedEngineer || ''}
                      onBlur={(e) => {
                        if (e.target.value !== (booking.assignedEngineer || '')) {
                          onUpdateStatus(booking.id, booking.status, e.target.value);
                        }
                      }}
                      className="form-input flex-1 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
