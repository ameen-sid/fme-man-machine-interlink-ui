import React from 'react';
import { Ruler } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function DimensionInspectionView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Dimension Inspection"
      selectedUnitLocation={selectedUnitLocation}
      icon={Ruler}
      badgeClassName="text-purple-600 bg-purple-50"
    />
  );
}
