import React from 'react';
import { Appointment, AppointmentStatus } from '../../types';
import { Calendar, Mail, Phone } from 'lucide-react';

const APPOINTMENT_STATUSES: AppointmentStatus[] = ['Pending', 'Scheduled', 'Completed', 'Cancelled'];

interface AdminAppointmentsProps {
  appointments: Appointment[];
  statusStyles: Record<string, string>;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

export const AdminAppointments: React.FC<AdminAppointmentsProps> = ({
  appointments,
  statusStyles,
  onUpdateStatus,
}) => {
  return (
    <div className="space-y-4 animate-fadeIn">
      {appointments.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-semibold">No appointments scheduled yet.</p>
        </div>
      ) : (
        appointments.map((apt) => (
          <div
            key={apt.id}
            className="glass-panel rounded-2xl border border-blue-900/30 p-5 sm:p-6 hover:border-blue-500/40 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-black text-blue-400 font-mono">{apt.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                      statusStyles[apt.status] || ''
                    }`}
                  >
                    {apt.status}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Created: {apt.createdAt}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-white">{apt.customerName}</h3>

                <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-blue-400" /> {apt.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-blue-400" /> {apt.phone}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-300">
                  <span>📅 Date: {apt.preferredDate}</span>
                  <span>⏰ Time: {apt.preferredTimeSlot}</span>
                  <span>🔗 Mode: {apt.meetingType}</span>
                </div>

                <div className="mt-3 p-3 rounded-xl bg-slate-950/60 border border-blue-900/30">
                  <p className="text-xs text-blue-400 font-bold">Topic: {apt.topic}</p>
                  {apt.notes && <p className="text-xs text-slate-400 mt-1">{apt.notes}</p>}
                </div>
              </div>

              <div className="shrink-0">
                <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5">
                  Update Status
                </label>
                <select
                  value={apt.status}
                  onChange={(e) => onUpdateStatus(apt.id, e.target.value as AppointmentStatus)}
                  className="form-select py-2 text-xs"
                >
                  {APPOINTMENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
