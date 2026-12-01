import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Y2vProcessFilters from './y2vProcessFilters';
import BawalEmptyY2vPage from './BawalEmptyY2vPage';

// Process views managed in dedicated folders
import WireCuttingAndStrippingView from './processes/wireCuttingAndStripping';
import ManualCrimpingView from './processes/manualCrimping';
import SubAssyView from './processes/subAssy';
import GrommetConnectorBootInstallationView from './processes/grommetConnectorBootInstallation';
import DimensionInspectionView from './processes/dimensionInspection';
import ContinuityTestView from './processes/continuityTest';
import WithStandVoltageView from './processes/withStandVoltage';
import VisualInspectionView from './processes/visualInspection';
import LineReportView from './processes/lineReport';

const PROCESS_VIEWS = {
  'Wire Cutting and Stripping': WireCuttingAndStrippingView,
  'Manual Crimping': ManualCrimpingView,
  'Sub Assy': SubAssyView,
  'Grommet Connector Boot Installation': GrommetConnectorBootInstallationView,
  'Dimension Inspection': DimensionInspectionView,
  'Continuity Test': ContinuityTestView,
  'With-Stand Voltage': WithStandVoltageView,
  'Visual Inspection': VisualInspectionView,
  'Line Report': LineReportView,
};

export default function Y2vLineLayout() {
  const { unit } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeProcess, setActiveProcess] = useState(
    location.state?.activeProcess || 'Wire Cutting and Stripping'
  );

  const currentUnit = unit || 'Gujrat';
  const isBawal = currentUnit.toLowerCase() === 'bawal';

  if (isBawal) {
    return <BawalEmptyY2vPage />;
  }

  const ActiveProcessView = PROCESS_VIEWS[activeProcess] || WireCuttingAndStrippingView;

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Top Breadcrumb & Back Bar */}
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
            {currentUnit} Unit
          </button>
          <span className="text-slate-400">/</span>
          <span className="text-blue-600 font-bold">Y2V Line</span>
          <span className="text-slate-400">/</span>
          <span className="text-slate-900 font-bold">{activeProcess}</span>
        </div>
      </div>

      {/* Process Filter Tabs */}
      <Y2vProcessFilters
        activeProcess={activeProcess}
        onSelectProcess={setActiveProcess}
      />

      {/* Active Process Content */}
      <ActiveProcessView selectedUnitLocation={currentUnit} />
    </div>
  );
}
