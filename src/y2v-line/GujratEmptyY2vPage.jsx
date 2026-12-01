import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function GujratEmptyY2vPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between bg-white p-3 px-4 rounded-2xl border border-slate-200 shadow-sm gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 py-2 px-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 text-xs font-bold cursor-pointer hover:bg-blue-100 transition-all shadow-sm"
          onClick={() => navigate('/y2v-line')}
          title="Back to Units"
        >
          <ArrowLeft size={16} />
          <span>Back to Sections</span>
        </button>

        <div className="flex items-center gap-2 bg-slate-100 py-1.5 px-3.5 rounded-full text-xs font-medium flex-wrap">
          <button
            type="button"
            className="text-slate-500 font-semibold hover:text-blue-600 bg-transparent border-none p-0 cursor-pointer"
            onClick={() => navigate('/y2v-line')}
            title="Change Unit"
          >
            Gujrat Unit
          </button>
          <span className="text-slate-400">/</span>
          <span className="text-blue-600 font-bold">Y2V Line</span>
        </div>
      </div>

      {/* Main Empty State Content Card */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[350px]">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-white to-amber-50/20 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight m-0 mb-3">
            No Machines Added to Gujrat Unit
          </h2>
          <p className="text-sm text-slate-500 m-0">
            Y2V Line checksheets and processes have not been configured for the Gujrat Plant yet.
          </p>
        </div>
      </div>
    </div>
  );
}
