import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Server, LogOut } from 'lucide-react';

export const AdminHeader: React.FC = () => {
  const { setIsAdmin, setActiveTab, isBackendConnected } = useApp();

  return (
    <div className="mb-8 p-6 rounded-3xl glass-panel-glow flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="badge badge-blue">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Provider Operations Desk</span>
          </span>
          <span className={`badge ${
            isBackendConnected ? 'badge-emerald' : 'badge-amber'
          }`}>
            <Server className="w-3.5 h-3.5" />
            <span>{isBackendConnected ? 'Java Spring Boot API Connected' : 'Local Standalone Mode'}</span>
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">OJ PROMOTIONS <span className="blue-gradient-text">Admin Management Portal</span></h2>
        <p className="text-xs text-slate-400 mt-1">Operational command center for service bookings, technical site visits & inquiry dispatch.</p>
      </div>

      <button
        onClick={() => {
          setIsAdmin(false);
          setActiveTab('home');
        }}
        className="self-start md:self-auto btn btn-secondary text-xs"
      >
        <LogOut className="w-4 h-4 text-blue-400" />
        <span>Exit to Customer Website</span>
      </button>
    </div>
  );
};
