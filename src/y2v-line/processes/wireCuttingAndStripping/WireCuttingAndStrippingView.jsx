import React from 'react';
import { Scissors } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function WireCuttingAndStrippingView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Wire Cutting and Stripping"
      selectedUnitLocation={selectedUnitLocation}
      icon={Scissors}
      badgeClassName="text-teal-600 bg-teal-50"
    />
  );
}
