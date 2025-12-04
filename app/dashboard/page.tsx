// app/dashboard/page.tsx
// Page 3: Dashboard Home

import { fetchDashboardCardData, fetchProductionLogs } from '@/app/lib/data';
import DashboardContent from '@/app/ui/dashboard/dashboard-content';

export default async function DashboardPage() {
  const initialData = await fetchDashboardCardData('today');
  const initialLogs = await fetchProductionLogs(10);

  return <DashboardContent initialData={initialData} initialLogs={initialLogs} />;
}
