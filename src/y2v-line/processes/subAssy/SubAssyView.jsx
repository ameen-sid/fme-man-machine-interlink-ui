import React from 'react';
import { Boxes } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function SubAssyView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Sub Assy"
      selectedUnitLocation={selectedUnitLocation}
      icon={Boxes}
      badgeClassName="text-indigo-600 bg-indigo-50"
    />
  );
}
