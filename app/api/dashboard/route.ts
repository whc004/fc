import { NextRequest, NextResponse } from 'next/server';
import { fetchDashboardCardData, fetchProductionLogs } from '@/app/lib/data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const period = searchParams.get('period') as 'today' | 'week' | 'month' || 'today';

    const [cardData, logs] = await Promise.all([
      fetchDashboardCardData(period),
      fetchProductionLogs(10)
    ]);

    return NextResponse.json({ cardData, logs });
  } catch (error) {
    console.error('Dashboard API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
