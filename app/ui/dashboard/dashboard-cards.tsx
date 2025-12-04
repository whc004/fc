'use client';

import {
  CpuChipIcon,
  ChartBarIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { useLanguage } from '@/app/lib/language-context';

interface DashboardCardData {
  totalMachines: number;
  activeMachines: number;
  todayOutput: number;
  avgEfficiency: number;
  totalDefects: number;
  lowEfficiencyMachines: number;
}

function DashboardCard({
  title,
  value,
  icon: Icon,
  subtitle,
  color = 'blue',
}: {
  title: string;
  value: string | number;
  icon: any;
  subtitle?: string;
  color?: 'blue' | 'green' | 'yellow' | 'red';
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className={`${lusitana.className} text-2xl font-bold mt-1`}>{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardCards({ data }: { data: DashboardCardData }) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <DashboardCard
        title={t.dashboard.cards.totalMachines}
        value={data.totalMachines}
        icon={CpuChipIcon}
        subtitle={`${data.activeMachines} ${t.dashboard.cards.activeMachines.toLowerCase()}`}
        color="blue"
      />
      <DashboardCard
        title={t.dashboard.cards.todayOutput}
        value={data.todayOutput.toFixed(1)}
        icon={ChartBarIcon}
        color="green"
      />
      <DashboardCard
        title={t.dashboard.cards.avgEfficiency}
        value={`${data.avgEfficiency.toFixed(1)}%`}
        icon={ChartBarIcon}
        color={data.avgEfficiency >= 70 ? 'green' : data.avgEfficiency >= 50 ? 'yellow' : 'red'}
      />
      <DashboardCard
        title={t.dashboard.cards.idleMachines}
        value={data.idleMachines}
        icon={ExclamationTriangleIcon}
        subtitle={`${data.workingMachines} ${t.dashboard.cards.workingMachines.toLowerCase()}`}
        color={data.idleMachines > 5 ? 'red' : data.idleMachines > 0 ? 'yellow' : 'green'}
      />
    </div>
  );
}
