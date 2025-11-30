// app/dashboard/page.tsx
// Page 3: Dashboard Home

import { Suspense } from 'react';
import { auth } from '@/auth';
import { fetchDashboardCardData, fetchProductionLogs } from '@/app/lib/data';
import { 
  CpuChipIcon, 
  ChartBarIcon, 
  ExclamationTriangleIcon,
  ArrowUpTrayIcon 
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import Link from 'next/link';

// Dashboard Cards Component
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

// Cards Wrapper
async function DashboardCards({ companyId }: { companyId: number }) {
  const data = await fetchDashboardCardData(companyId);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <DashboardCard
        title="Total Machines 总机台"
        value={data.totalMachines}
        icon={CpuChipIcon}
        subtitle={`${data.activeMachines} active`}
        color="blue"
      />
      <DashboardCard
        title="Today Output 今日产量"
        value={data.todayOutput.toFixed(1)}
        icon={ChartBarIcon}
        color="green"
      />
      <DashboardCard
        title="Avg Efficiency 平均效率"
        value={`${data.avgEfficiency.toFixed(1)}%`}
        icon={ChartBarIcon}
        color={data.avgEfficiency >= 70 ? 'green' : data.avgEfficiency >= 50 ? 'yellow' : 'red'}
      />
      <DashboardCard
        title="Total Defects 总缺陷"
        value={data.totalDefects}
        icon={ExclamationTriangleIcon}
        subtitle={`${data.lowEfficiencyMachines} low efficiency`}
        color={data.totalDefects > 100 ? 'red' : 'yellow'}
      />
    </div>
  );
}

// Recent Production Logs
async function RecentProductionLogs({ companyId }: { companyId: number }) {
  const logs = await fetchProductionLogs(companyId, 10);

  if (logs.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 text-center">
        <div className="flex flex-col items-center">
          <ArrowUpTrayIcon className="w-12 h-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No production data yet
          </h3>
          <p className="text-gray-500 mb-6">
            Upload your first CSV file to start tracking production
          </p>
          <Link
            href="/dashboard/upload"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
            Upload CSV 上传数据
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-semibold text-gray-900">Recent Production 最近生产记录</h3>
        <Link href="/dashboard/production" className="text-blue-600 text-sm hover:underline">
          View all →
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Machine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shift</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Output</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Efficiency</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Defects</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {log.machine_code}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.log_date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.shift}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {Number(log.output).toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                    Number(log.efficiency) >= 70 ? 'bg-green-100 text-green-700' :
                    Number(log.efficiency) >= 50 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {Number(log.efficiency).toFixed(1)}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.total_defects}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Loading Skeleton
function CardsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-8 w-16 bg-gray-200 rounded"></div>
            </div>
            <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-pulse">
      <div className="h-6 w-48 bg-gray-200 rounded mb-6"></div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-gray-100 rounded"></div>
        ))}
      </div>
    </div>
  );
}

// Main Dashboard Page
export default async function DashboardPage() {
  const session = await auth();
  const companyId = (session?.user as any)?.companyId || 1;
  const userName = session?.user?.name || 'User';

  return (
    <main className="p-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className={`${lusitana.className} text-2xl font-bold text-gray-900`}>
          Welcome back, {userName} 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here&apos;s what&apos;s happening with your factory today.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="mb-8">
        <Suspense fallback={<CardsSkeleton />}>
          <DashboardCards companyId={companyId} />
        </Suspense>
      </div>

      {/* Recent Production */}
      <Suspense fallback={<TableSkeleton />}>
        <RecentProductionLogs companyId={companyId} />
      </Suspense>
    </main>
  );
}
