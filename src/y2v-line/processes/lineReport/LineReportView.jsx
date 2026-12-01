import React, { useState } from 'react';
import { FileBarChart2 } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

const LINE_REPORT_TABS = ['Daily Report', 'Monthly Report'];

export default function LineReportView({ selectedUnitLocation = 'Gujrat' }) {
  const [activeReportTab, setActiveReportTab] = useState('Daily Report');

  const reportSwitchTabs = (
    <div
      className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200"
      role="tablist"
      aria-label="Line Report Period"
    >
      {LINE_REPORT_TABS.map((reportTab) => {
        const isActive = activeReportTab === reportTab;
        return (
          <button
            key={reportTab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveReportTab(reportTab)}
            className={`border-none py-1 px-3 rounded-full text-xs cursor-pointer whitespace-nowrap transition-all ${
              isActive
                ? 'bg-white text-slate-900 font-bold shadow-sm'
                : 'bg-transparent text-slate-500 font-semibold hover:text-slate-900'
            }`}
          >
            {reportTab}
          </button>
        );
      })}
    </div>
  );

  return (
    <Y2vEmptyProcessView
      processName="Line Report"
      selectedUnitLocation={selectedUnitLocation}
      icon={FileBarChart2}
      badgeClassName="text-blue-600 bg-blue-50"
      headerLeftActions={reportSwitchTabs}
      badgeLabel={`Line Report - ${activeReportTab}`}
      emptySubject={`${activeReportTab} (Line Report)`}
    />
  );
}
