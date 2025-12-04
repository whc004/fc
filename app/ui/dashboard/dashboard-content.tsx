'use client';

import { useState, useEffect } from 'react';
import DashboardCards from '@/app/ui/dashboard/dashboard-cards';
import RecentProduction from '@/app/ui/dashboard/recent-production';
import TimePeriodSelector, { type TimePeriod } from '@/app/ui/dashboard/time-period-selector';
import { DashboardCardData, ProductionLogTable } from '@/app/lib/definitions';

interface DashboardContentProps {
  initialData: DashboardCardData;
  initialLogs: ProductionLogTable[];
}

export default function DashboardContent({ initialData, initialLogs }: DashboardContentProps) {
  const [period, setPeriod] = useState<TimePeriod>('today');
  const [data, setData] = useState<DashboardCardData>(initialData);
  const [logs, setLogs] = useState<ProductionLogTable[]>(initialLogs);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch(`/api/dashboard?period=${period}`);
        if (response.ok) {
          const result = await response.json();
          setData(result.cardData);
          setLogs(result.logs);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [period]);

  return (
    <main className="p-6">
      {/* Time Period Selector */}
      <div className="mb-6">
        <TimePeriodSelector value={period} onChange={setPeriod} />
      </div>

      {/* Dashboard Cards */}
      <div className="mb-8">
        {loading ? (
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
        ) : (
          <DashboardCards data={data} />
        )}
      </div>

      {/* Recent Production */}
      <RecentProduction logs={logs} />
    </main>
  );
}
