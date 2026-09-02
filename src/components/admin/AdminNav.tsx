import React from 'react';
import { LayoutDashboard, ClipboardList, Calendar, MessageSquare } from 'lucide-react';

export type AdminTab = 'overview' | 'bookings' | 'appointments' | 'inquiries';

interface AdminNavProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  bookingsCount: number;
  appointmentsCount: number;
  inquiriesCount: number;
}

export const AdminNav: React.FC<AdminNavProps> = ({
  activeTab,
  setActiveTab,
  bookingsCount,
  appointmentsCount,
  inquiriesCount,
}) => {
  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
    { id: 'bookings', label: `Bookings (${bookingsCount})`, icon: <ClipboardList className="w-4 h-4 shrink-0" /> },
    { id: 'appointments', label: `Appointments (${appointmentsCount})`, icon: <Calendar className="w-4 h-4 shrink-0" /> },
    { id: 'inquiries', label: `Inquiries (${inquiriesCount})`, icon: <MessageSquare className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-blue-900/30 w-full sm:w-fit mb-6 sm:mb-8 overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => setActiveTab(t.id)}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all shrink-0 ${
            activeTab === t.id
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          {t.icon}
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
};
