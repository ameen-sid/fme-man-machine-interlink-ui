import React from 'react';
import { Eye } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function VisualInspectionView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Visual Inspection"
      selectedUnitLocation={selectedUnitLocation}
      icon={Eye}
      badgeClassName="text-teal-600 bg-teal-50"
    />
  );
}
