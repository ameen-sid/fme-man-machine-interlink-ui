import React from 'react';
import { Activity } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function ContinuityTestView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Continuity Test"
      selectedUnitLocation={selectedUnitLocation}
      icon={Activity}
      badgeClassName="text-emerald-600 bg-emerald-50"
    />
  );
}
