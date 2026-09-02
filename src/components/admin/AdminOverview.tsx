import React from 'react';
import { Booking, Appointment } from '../../types';
import {
  ClipboardList,
  Clock,
  Activity,
  DollarSign,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { AdminTab } from './AdminNav';

interface AdminOverviewProps {
  bookings: Booking[];
  appointments: Appointment[];
  statusStyles: Record<string, string>;
  onNavigateToTab: (tab: AdminTab) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  bookings,
  appointments,
  statusStyles,
  onNavigateToTab,
}) => {
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === 'Pending Review').length;
  const activeBookings = bookings.filter((b) => b.status === 'In Progress').length;
  const totalRevenuePipeline = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((acc, b) => acc + b.estimatedCost, 0);

  const pendingAppointments = appointments.filter(
    (a) => a.status === 'Pending' || a.status === 'Scheduled'
  ).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Bookings',
            value: totalBookings,
            icon: <ClipboardList className="w-5 h-5 text-blue-400" />,
            borderColor: 'border-blue-500/20',
          },
          {
            label: 'Pending Review',
            value: pendingBookings,
            icon: <Clock className="w-5 h-5 text-amber-400" />,
            borderColor: 'border-amber-500/20',
          },
          {
            label: 'Active On-Site Jobs',
            value: activeBookings,
            icon: <Activity className="w-5 h-5 text-blue-300" />,
            borderColor: 'border-blue-400/20',
          },
          {
            label: 'Revenue Pipeline',
            value: `$${totalRevenuePipeline.toLocaleString()}`,
            icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
            borderColor: 'border-emerald-500/20',
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`glass-panel rounded-2xl p-5 border ${card.borderColor}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg bg-slate-900/80 border border-blue-900/30">
                {card.icon}
              </div>
              <TrendingUp className="w-4 h-4 text-slate-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">{card.value}</div>
            <div className="text-xs text-slate-400 font-semibold mt-0.5">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Pending Appointments Alert Banner */}
      {pendingAppointments > 0 && (
        <div className="glass-panel rounded-2xl p-5 border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="text-sm font-bold text-white">
                {pendingAppointments} consultation appointment(s) awaiting confirmation
              </span>
              <p className="text-xs text-slate-400">Review and confirm or reschedule client consultations.</p>
            </div>
          </div>
          <button
            onClick={() => onNavigateToTab('appointments')}
            className="shrink-0 btn btn-primary text-xs"
          >
            Review Now
          </button>
        </div>
      )}

      {/* Recent Activity Table */}
      <div className="glass-panel rounded-2xl border border-blue-900/30 overflow-hidden">
        <div className="px-6 py-4 border-b border-blue-900/30 flex items-center justify-between">
          <h3 className="text-base font-extrabold text-white">Recent Booking Activity</h3>
          <button
            onClick={() => onNavigateToTab('bookings')}
            className="text-xs text-blue-400 font-bold hover:text-blue-300 transition-colors"
          >
            View All →
          </button>
        </div>
        <div className="divide-y divide-blue-900/20">
          {bookings.slice(0, 5).map((booking) => (
            <div
              key={booking.id}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-900/40 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-blue-400 font-mono">{booking.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      statusStyles[booking.status] || ''
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
                <p className="text-sm font-bold text-white mt-0.5">{booking.customerName}</p>
                <p className="text-xs text-slate-400">{booking.eventType}</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-blue-400">
                  ${booking.estimatedCost.toLocaleString()}
                </span>
                <p className="text-[10px] text-slate-500 mt-0.5">{booking.eventDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
