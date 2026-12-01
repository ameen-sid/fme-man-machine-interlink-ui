import React from 'react';
import { Zap } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function WithStandVoltageView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="With-Stand Voltage"
      selectedUnitLocation={selectedUnitLocation}
      icon={Zap}
      badgeClassName="text-amber-600 bg-amber-50"
    />
  );
}
