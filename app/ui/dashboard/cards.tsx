import {
  CpuChipIcon,
  BoltIcon,
  ArchiveBoxIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { fetchDashboardCardData } from '@/app/lib/data';

const iconMap = {
  machines: CpuChipIcon,
  active: BoltIcon,
  output: ArchiveBoxIcon,
  efficiency: ChartBarIcon,
};

export default async function CardWrapper() {
  // TODO: In a real app, get this from the user's session
  const companyId = 1; 

  const {
    totalMachines,
    activeMachines,
    todayOutput,
    avgEfficiency,
  } = await fetchDashboardCardData(companyId);

  return (
    <>
      <Card title="Total Machines" value={totalMachines} type="machines" />
      <Card title="Active Machines" value={activeMachines} type="active" />
      <Card 
        title="Today's Output" 
        value={`${Number(todayOutput).toFixed(1)} m`} 
        type="output" 
      />
      <Card 
        title="Avg Efficiency" 
        value={`${Number(avgEfficiency).toFixed(1)}%`} 
        type="efficiency" 
      />
    </>
  );
}

export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: 'machines' | 'active' | 'output' | 'efficiency';
}) {
  const Icon = iconMap[type];

  return (
    <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
      <div className="flex p-4">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="ml-2 text-sm font-medium">{title}</h3>
      </div>
      <p
        className={`${lusitana.className}
          truncate rounded-xl bg-white px-4 py-8 text-center text-2xl`}
      >
        {value}
      </p>
    </div>
  );
}