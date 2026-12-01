import React from 'react';
import { Y2V_PROCESSES } from './constants';

export default function Y2vProcessFilters({
  activeProcess = 'Wire Cutting and Stripping',
  onSelectProcess,
}) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-full max-w-full overflow-x-auto whitespace-nowrap">
      {Y2V_PROCESSES.map((tab) => {
        const isActive = activeProcess === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            className={`border-none rounded-full text-xs font-semibold cursor-pointer inline-flex flex-col items-center justify-center whitespace-nowrap transition-all shrink-0 ${
              tab.subLabel ? 'py-1.5 px-4' : 'py-2 px-4'
            } ${
              isActive
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'bg-transparent text-slate-500 hover:text-slate-900'
            }`}
            onClick={() => onSelectProcess && onSelectProcess(tab.id)}
          >
            <span className="leading-tight">{tab.label}</span>
            {tab.subLabel && (
              <span className="text-[10px] font-bold tracking-wide leading-tight text-slate-900">
                {tab.subLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
