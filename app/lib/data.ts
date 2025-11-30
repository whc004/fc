// app/lib/data.ts
// Database queries for FactorySight

import postgres from 'postgres';
import {
  Company,
  User,
  Machine,
  ProductionLog,
  ProductionLogTable,
  RosterTable,
  MachineTable,
  DashboardCardData,
  OutputByDate,
  EfficiencyByMachine,
  DefectSummary,
} from './definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// ============ COMPANY ============
export async function fetchCompanyByCode(companyCode: string) {
  try {
    const data = await sql<Company[]>`
      SELECT * FROM company WHERE company_code = ${companyCode}
    `;
    return data[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch company.');
  }
}

// ============ USER ============
export async function fetchUserByAccountNumber(accountNumber: string) {
  try {
    const data = await sql<User[]>`
      SELECT * FROM users WHERE account_number = ${accountNumber}
    `;
    return data[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch user.');
  }
}

export async function fetchUsersByCompany(companyId: number) {
  try {
    const data = await sql<User[]>`
      SELECT * FROM users 
      WHERE company_id = ${companyId} 
      ORDER BY created_at DESC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch users.');
  }
}

// ============ MACHINE ============
export async function fetchMachines(companyId: number) {
  try {
    const data = await sql<Machine[]>`
      SELECT * FROM machine 
      WHERE company_id = ${companyId}
      ORDER BY machine_code ASC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch machines.');
  }
}

export async function fetchMachineByCode(companyId: number, machineCode: string) {
  try {
    const data = await sql<Machine[]>`
      SELECT * FROM machine 
      WHERE company_id = ${companyId} AND machine_code = ${machineCode}
    `;
    return data[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch machine.');
  }
}

// ============ PRODUCTION LOG ============
export async function fetchProductionLogs(companyId: number, limit: number = 50) {
  try {
    const data = await sql<ProductionLogTable[]>`
      SELECT 
        pl.id,
        m.machine_code,
        m.machine_name,
        pl.log_date,
        pl.log_time,
        pl.shift,
        (pl.custom_data->>'output')::numeric as output,
        (pl.custom_data->>'efficiency')::numeric as efficiency,
        (
          COALESCE((pl.custom_data->>'defect_short_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_long_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_broken_warp')::int, 0) +
          COALESCE((pl.custom_data->>'defect_left_edge')::int, 0) +
          COALESCE((pl.custom_data->>'defect_right_edge')::int, 0) +
          COALESCE((pl.custom_data->>'defect_waste_edge')::int, 0) +
          COALESCE((pl.custom_data->>'defect_weft_storage')::int, 0)
        ) as total_defects,
        u.name as uploaded_by_name
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      LEFT JOIN users u ON pl.uploaded_by = u.id
      WHERE pl.company_id = ${companyId}
      ORDER BY pl.log_date DESC, pl.log_time DESC
      LIMIT ${limit}
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch production logs.');
  }
}

export async function fetchProductionLogsByMachine(companyId: number, machineCode: string) {
  try {
    const data = await sql<ProductionLogTable[]>`
      SELECT 
        pl.id,
        m.machine_code,
        m.machine_name,
        pl.log_date,
        pl.log_time,
        pl.shift,
        (pl.custom_data->>'output')::numeric as output,
        (pl.custom_data->>'efficiency')::numeric as efficiency,
        (
          COALESCE((pl.custom_data->>'defect_short_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_long_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_broken_warp')::int, 0)
        ) as total_defects,
        u.name as uploaded_by_name
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      LEFT JOIN users u ON pl.uploaded_by = u.id
      WHERE pl.company_id = ${companyId} AND m.machine_code = ${machineCode}
      ORDER BY pl.log_date DESC, pl.log_time DESC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch production logs by machine.');
  }
}

export async function fetchProductionLogsByDate(companyId: number, date: string) {
  try {
    const data = await sql<ProductionLogTable[]>`
      SELECT 
        pl.id,
        m.machine_code,
        m.machine_name,
        pl.log_date,
        pl.log_time,
        pl.shift,
        (pl.custom_data->>'output')::numeric as output,
        (pl.custom_data->>'efficiency')::numeric as efficiency,
        (
          COALESCE((pl.custom_data->>'defect_short_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_long_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_broken_warp')::int, 0)
        ) as total_defects,
        u.name as uploaded_by_name
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      LEFT JOIN users u ON pl.uploaded_by = u.id
      WHERE pl.company_id = ${companyId} AND pl.log_date = ${date}
      ORDER BY m.machine_code ASC, pl.log_time ASC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch production logs by date.');
  }
}

// ============ DASHBOARD DATA ============
export async function fetchDashboardCardData(companyId: number): Promise<DashboardCardData> {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    // Total and active machines
    const machineData = await sql`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE status = 'active') as active
      FROM machine 
      WHERE company_id = ${companyId}
    `;

    // Today's production stats
    const productionData = await sql`
      SELECT 
        COALESCE(SUM((custom_data->>'output')::numeric), 0) as total_output,
        COALESCE(AVG((custom_data->>'efficiency')::numeric), 0) as avg_efficiency,
        COALESCE(SUM(
          COALESCE((custom_data->>'defect_short_weft')::int, 0) +
          COALESCE((custom_data->>'defect_long_weft')::int, 0) +
          COALESCE((custom_data->>'defect_broken_warp')::int, 0) +
          COALESCE((custom_data->>'defect_left_edge')::int, 0) +
          COALESCE((custom_data->>'defect_right_edge')::int, 0) +
          COALESCE((custom_data->>'defect_waste_edge')::int, 0) +
          COALESCE((custom_data->>'defect_weft_storage')::int, 0)
        ), 0) as total_defects
      FROM productionlog
      WHERE company_id = ${companyId} AND log_date = ${today}
    `;

    // Low efficiency count (machines with avg efficiency < 50%)
    const lowEfficiencyData = await sql`
      SELECT COUNT(DISTINCT machine_id) as count
      FROM productionlog
      WHERE company_id = ${companyId} 
        AND log_date = ${today}
        AND (custom_data->>'efficiency')::numeric < 50
        AND (custom_data->>'efficiency')::numeric > 0
    `;

    return {
      totalMachines: Number(machineData[0].total) || 0,
      activeMachines: Number(machineData[0].active) || 0,
      todayOutput: Number(productionData[0].total_output) || 0,
      avgEfficiency: Number(productionData[0].avg_efficiency) || 0,
      totalDefects: Number(productionData[0].total_defects) || 0,
      lowEfficiencyMachines: Number(lowEfficiencyData[0].count) || 0,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch dashboard card data.');
  }
}

// ============ CHART DATA ============
export async function fetchOutputByDate(companyId: number, days: number = 7): Promise<OutputByDate[]> {
  try {
    const data = await sql<OutputByDate[]>`
      SELECT 
        log_date as date,
        SUM((custom_data->>'output')::numeric) as output
      FROM productionlog
      WHERE company_id = ${companyId}
        AND log_date >= CURRENT_DATE - ${days}
      GROUP BY log_date
      ORDER BY log_date ASC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch output by date.');
  }
}

export async function fetchEfficiencyByMachine(companyId: number): Promise<EfficiencyByMachine[]> {
  try {
    const data = await sql<EfficiencyByMachine[]>`
      SELECT 
        m.machine_code,
        AVG((pl.custom_data->>'efficiency')::numeric) as efficiency
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      WHERE pl.company_id = ${companyId}
        AND pl.log_date >= CURRENT_DATE - 7
      GROUP BY m.machine_code
      ORDER BY efficiency DESC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch efficiency by machine.');
  }
}

export async function fetchDefectSummary(companyId: number): Promise<DefectSummary[]> {
  try {
    const data = await sql`
      SELECT 
        SUM(COALESCE((custom_data->>'defect_short_weft')::int, 0)) as short_weft,
        SUM(COALESCE((custom_data->>'defect_long_weft')::int, 0)) as long_weft,
        SUM(COALESCE((custom_data->>'defect_broken_warp')::int, 0)) as broken_warp,
        SUM(COALESCE((custom_data->>'defect_left_edge')::int, 0)) as left_edge,
        SUM(COALESCE((custom_data->>'defect_right_edge')::int, 0)) as right_edge,
        SUM(COALESCE((custom_data->>'defect_waste_edge')::int, 0)) as waste_edge,
        SUM(COALESCE((custom_data->>'defect_weft_storage')::int, 0)) as weft_storage
      FROM productionlog
      WHERE company_id = ${companyId}
        AND log_date >= CURRENT_DATE - 7
    `;

    return [
      { defect_type: '短纬', count: Number(data[0].short_weft) || 0 },
      { defect_type: '长纬', count: Number(data[0].long_weft) || 0 },
      { defect_type: '断经', count: Number(data[0].broken_warp) || 0 },
      { defect_type: '左绞边', count: Number(data[0].left_edge) || 0 },
      { defect_type: '右绞边', count: Number(data[0].right_edge) || 0 },
      { defect_type: '废边', count: Number(data[0].waste_edge) || 0 },
      { defect_type: '储纬器', count: Number(data[0].weft_storage) || 0 },
    ];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch defect summary.');
  }
}

// ============ ROSTER ============
export async function fetchRoster(companyId: number): Promise<RosterTable[]> {
  try {
    const data = await sql<RosterTable[]>`
      SELECT 
        r.id,
        u.name as user_name,
        m.machine_code,
        m.machine_name,
        r.shift,
        r.position,
        r.start_date,
        r.end_date
      FROM roster r
      JOIN users u ON r.user_id = u.id
      JOIN machine m ON r.machine_id = m.id
      WHERE r.company_id = ${companyId}
      ORDER BY m.machine_code ASC, r.shift ASC
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch roster.');
  }
}

// ============ AUDIT LOG ============
export async function fetchAuditLogs(companyId: number, limit: number = 50) {
  try {
    const data = await sql`
      SELECT 
        al.*,
        u.name as user_name
      FROM auditlog al
      LEFT JOIN users u ON al.user_id = u.id
      WHERE al.company_id = ${companyId}
      ORDER BY al.created_at DESC
      LIMIT ${limit}
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch audit logs.');
  }
}

// ============ PAGINATION HELPER ============
const ITEMS_PER_PAGE = 10;

export async function fetchProductionLogsPages(companyId: number, query: string): Promise<number> {
  try {
    const data = await sql`
      SELECT COUNT(*)
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      WHERE pl.company_id = ${companyId}
        AND (
          m.machine_code ILIKE ${`%${query}%`} OR
          pl.shift ILIKE ${`%${query}%`} OR
          pl.log_date::text ILIKE ${`%${query}%`}
        )
    `;
    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of production logs.');
  }
}

export async function fetchFilteredProductionLogs(
  companyId: number,
  query: string,
  currentPage: number
): Promise<ProductionLogTable[]> {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const data = await sql<ProductionLogTable[]>`
      SELECT 
        pl.id,
        m.machine_code,
        m.machine_name,
        pl.log_date,
        pl.log_time,
        pl.shift,
        (pl.custom_data->>'output')::numeric as output,
        (pl.custom_data->>'efficiency')::numeric as efficiency,
        (
          COALESCE((pl.custom_data->>'defect_short_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_long_weft')::int, 0) +
          COALESCE((pl.custom_data->>'defect_broken_warp')::int, 0)
        ) as total_defects,
        u.name as uploaded_by_name
      FROM productionlog pl
      JOIN machine m ON pl.machine_id = m.id
      LEFT JOIN users u ON pl.uploaded_by = u.id
      WHERE pl.company_id = ${companyId}
        AND (
          m.machine_code ILIKE ${`%${query}%`} OR
          pl.shift ILIKE ${`%${query}%`} OR
          pl.log_date::text ILIKE ${`%${query}%`}
        )
      ORDER BY pl.log_date DESC, pl.log_time DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch filtered production logs.');
  }
}