import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AdminHeader } from './admin/AdminHeader';
import { AdminNav, AdminTab } from './admin/AdminNav';
import { AdminOverview } from './admin/AdminOverview';
import { AdminBookings } from './admin/AdminBookings';
import { AdminAppointments } from './admin/AdminAppointments';
import { AdminInquiries } from './admin/AdminInquiries';

const statusStyles: Record<string, string> = {
  'Pending Review': 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'Confirmed':      'bg-blue-500/10 text-blue-300 border-blue-500/30',
  'In Progress':    'bg-blue-600/10 text-blue-400 border-blue-600/30',
  'Completed':      'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'Cancelled':      'bg-red-500/10 text-red-400 border-red-500/30',
  'Scheduled':      'bg-blue-500/10 text-blue-300 border-blue-500/30',
  'Pending':        'bg-amber-500/10 text-amber-400 border-amber-500/30',
};

export const AdminDashboard: React.FC = () => {
  const { bookings, appointments, inquiries, updateBookingStatus, updateAppointmentStatus } = useApp();
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');

  return (
    <div className="py-8 bg-[#060b14] min-h-screen">
      <div className="max-w-7xl">
        
        {/* Dedicated Admin Header Banner */}
        <AdminHeader />

        {/* Tab Navigation */}
        <AdminNav
          activeTab={adminTab}
          setActiveTab={setAdminTab}
          bookingsCount={bookings.length}
          appointmentsCount={appointments.length}
          inquiriesCount={inquiries.length}
        />

        {/* Tab Content Views */}
        {adminTab === 'overview' && (
          <AdminOverview
            bookings={bookings}
            appointments={appointments}
            statusStyles={statusStyles}
            onNavigateToTab={setAdminTab}
          />
        )}

        {adminTab === 'bookings' && (
          <AdminBookings
            bookings={bookings}
            statusStyles={statusStyles}
            onUpdateStatus={updateBookingStatus}
          />
        )}

        {adminTab === 'appointments' && (
          <AdminAppointments
            appointments={appointments}
            statusStyles={statusStyles}
            onUpdateStatus={updateAppointmentStatus}
          />
        )}

        {adminTab === 'inquiries' && (
          <AdminInquiries inquiries={inquiries} />
        )}

      </div>
    </div>
  );
};
