import React from 'react';
import { ContactInquiry } from '../../types';
import { MessageSquare, Mail, Phone } from 'lucide-react';

interface AdminInquiriesProps {
  inquiries: ContactInquiry[];
}

export const AdminInquiries: React.FC<AdminInquiriesProps> = ({ inquiries }) => {
  return (
    <div className="space-y-4 animate-fadeIn">
      {inquiries.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-semibold">No client inquiries received yet.</p>
        </div>
      ) : (
        inquiries.map((inq) => (
          <div
            key={inq.id}
            className="glass-panel rounded-2xl border border-blue-900/30 p-5 sm:p-6 hover:border-blue-500/40 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-black text-blue-400 font-mono">{inq.id}</span>
                  {inq.serviceCategory && (
                    <span className="badge badge-blue text-[10px]">
                      {inq.serviceCategory}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Received: {inq.createdAt ? inq.createdAt.split('T')[0] : 'Today'}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-white">{inq.name}</h3>

                <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-blue-400" /> {inq.email}
                  </span>
                  {inq.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-blue-400" /> {inq.phone}
                    </span>
                  )}
                </div>

                <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-blue-900/30 text-xs text-slate-200 leading-relaxed">
                  <p className="font-semibold text-slate-400 mb-1 text-[10px] uppercase tracking-wider">
                    Client Message:
                  </p>
                  "{inq.message}"
                </div>
              </div>

              <a
                href={`mailto:${inq.email}?subject=RE: OJ PROMOTIONS Inquiry ${inq.id}`}
                className="shrink-0 btn btn-primary text-xs"
              >
                <Mail className="w-4 h-4" />
                <span>Reply via Email</span>
              </a>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
