// app/lib/definitions.ts
// Type definitions for FactorySight - Factory Productivity System

// ============ COMPANY ============
export type Company = {
  id: number;
  company_code: string;      // "ZZJ-001" (for login)
  company_name: string;      // "zzj公司"
  region: string;            // "cn-east"
  log_template: LogTemplate;
  created_at: string;
};

export type LogTemplate = {
  fields: FieldDefinition[];
};

export type FieldDefinition = {
  name: string;
  label: string;
  type: 'text' | 'number';
};

// ============ USER ============
export type User = {
  id: number;
  company_id: number;
  account_number: string;
  password: string;
  name: string;
  role: 'STAR' | 'OTHER';
  permissions: UserPermissions;
  language: 'en' | 'zh';
  is_active: boolean;
  created_at: string;
  created_by: number | null;
};

export type UserPermissions = {
  can_manage_users?: boolean;
  can_manage_machines?: boolean;
  can_manage_roster?: boolean;
  can_upload_data?: boolean;
  can_delete_data?: boolean;
  can_view_audit?: boolean;
  can_view_all_data?: boolean;
};

// ============ MACHINE ============
export type Machine = {
  id: number;
  company_id: number;
  machine_code: string;      // "0301"
  machine_name: string;      // "喷气机台 301"
  status: 'active' | 'maintenance' | 'offline';
  created_at: string;
};

// ============ PRODUCTION LOG ============
export type ProductionLog = {
  id: number;
  company_id: number;
  machine_id: number;
  log_date: string;          // "2025-10-17"
  log_time: string;          // "08:00"
  shift: string;             // "A" / "B" / "C"
  custom_data: ProductionData;
  uploaded_by: number;
  created_at: string;
};

// Custom data structure for textile factory
export type ProductionData = {
  position?: string | null;  // 岗位
  output: number;            // 产量
  weft_count: number;        // 纬数（k）
  efficiency: number;        // 效率％
  defect_short_weft: number; // 短纬
  defect_long_weft: number;  // 长纬
  defect_broken_warp: number;// 断经
  defect_left_edge: number;  // 左绞边
  defect_right_edge: number; // 右绞边
  defect_waste_edge: number; // 废边
  defect_weft_storage: number;// 储纬器
};

// ============ ROSTER ============
export type Roster = {
  id: number;
  company_id: number;
  user_id: number;
  machine_id: number;
  shift: 'A' | 'B' | 'C';
  position: string;
  start_date: string;
  end_date: string | null;
  created_at: string;
  updated_by: number;
};

// ============ AUDIT LOG ============
export type AuditLog = {
  id: number;
  company_id: number;
  user_id: number;
  action: 'UPLOAD_CSV' | 'UPDATE_USER' | 'DELETE' | 'UPDATE_PASSWORD' | 'UPDATE_ROSTER' | 'CREATE_ROSTER';
  table_name: string;
  record_id: number;
  old_value: Record<string, any> | null;
  new_value: Record<string, any> | null;
  created_at: string;
};

// ============ TABLE DISPLAY TYPES ============
// For showing data with joins in the UI

export type ProductionLogTable = {
  id: number;
  machine_code: string;
  machine_name: string;
  log_date: string;
  log_time: string;
  shift: string;
  output: number;
  efficiency: number;
  total_defects: number;
  uploaded_by_name: string;
};

export type RosterTable = {
  id: number;
  user_name: string;
  machine_code: string;
  machine_name: string;
  shift: string;
  position: string;
  start_date: string;
  end_date: string | null;
};

export type MachineTable = {
  id: number;
  machine_code: string;
  machine_name: string;
  status: string;
  total_output: number;
  avg_efficiency: number;
};

// ============ DASHBOARD CARDS ============
export type DashboardCardData = {
  totalMachines: number;
  activeMachines: number;
  todayOutput: number;
  avgEfficiency: number;
  totalDefects: number;
  lowEfficiencyMachines: number;  // machines with efficiency < 50%
};

// ============ CHART DATA ============
export type OutputByDate = {
  date: string;
  output: number;
};

export type EfficiencyByMachine = {
  machine_code: string;
  efficiency: number;
};

export type DefectSummary = {
  defect_type: string;
  count: number;
};