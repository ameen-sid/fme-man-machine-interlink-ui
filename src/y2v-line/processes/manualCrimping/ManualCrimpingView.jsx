import React from 'react';
import { Wrench } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function ManualCrimpingView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Manual Crimping"
      selectedUnitLocation={selectedUnitLocation}
      icon={Wrench}
      badgeClassName="text-blue-600 bg-blue-50"
    />
  );
}
