import React from 'react';
import { Cable } from 'lucide-react';
import Y2vEmptyProcessView from '../../shared/Y2vEmptyProcessView';

export default function GrommetConnectorBootInstallationView({ selectedUnitLocation = 'Gujrat' }) {
  return (
    <Y2vEmptyProcessView
      processName="Grommet Connector Boot Installation"
      selectedUnitLocation={selectedUnitLocation}
      icon={Cable}
      badgeClassName="text-cyan-600 bg-cyan-50"
    />
  );
}
