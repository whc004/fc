// app/lib/placeholder-data.ts
// Test data for FactorySight - Use this for local development before connecting to database

// ============ COMPANY ============
export const companies = [
  {
    id: 1,
    company_code: 'ZZJ-001',
    company_name: 'zzj公司',
    region: 'cn-east',
    log_template: {
      fields: [
        { name: 'position', label: '岗位', type: 'text' },
        { name: 'output', label: '产量', type: 'number' },
        { name: 'weft_count', label: '纬数（k）', type: 'number' },
        { name: 'efficiency', label: '效率％', type: 'number' },
        { name: 'defect_short_weft', label: '短纬', type: 'number' },
        { name: 'defect_long_weft', label: '长纬', type: 'number' },
        { name: 'defect_broken_warp', label: '断经', type: 'number' },
        { name: 'defect_left_edge', label: '左绞边', type: 'number' },
        { name: 'defect_right_edge', label: '右绞边', type: 'number' },
        { name: 'defect_waste_edge', label: '废边', type: 'number' },
        { name: 'defect_weft_storage', label: '储纬器', type: 'number' },
      ],
    },
  },
];

// ============ USERS ============
// Password for all: 123456
export const users = [
  {
    id: 1,
    company_id: 1,
    account_number: 'ceo001',
    password: '123456',
    name: '王董事長',
    role: 'STAR',
    permissions: {
      can_manage_users: true,
      can_manage_machines: true,
      can_manage_roster: true,
      can_upload_data: true,
      can_delete_data: true,
      can_view_audit: true,
      can_view_all_data: true,
    },
    language: 'zh',
    is_active: true,
  },
  {
    id: 2,
    company_id: 1,
    account_number: 'manager001',
    password: '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    name: '李經理',
    role: 'OTHER',
    permissions: {
      can_manage_users: false,
      can_manage_machines: false,
      can_manage_roster: true,
      can_upload_data: true,
      can_delete_data: false,
      can_view_audit: true,
      can_view_all_data: true,
    },
    language: 'zh',
    is_active: true,
  },
  {
    id: 3,
    company_id: 1,
    account_number: 'worker001',
    password: '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    name: '張三',
    role: 'OTHER',
    permissions: {
      can_manage_users: false,
      can_manage_machines: false,
      can_manage_roster: false,
      can_upload_data: true,
      can_delete_data: false,
      can_view_audit: false,
      can_view_all_data: false,
    },
    language: 'zh',
    is_active: true,
  },
  {
    id: 4,
    company_id: 1,
    account_number: 'worker002',
    password: '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    name: '李四',
    role: 'OTHER',
    permissions: {
      can_manage_users: false,
      can_manage_machines: false,
      can_manage_roster: false,
      can_upload_data: true,
      can_delete_data: false,
      can_view_audit: false,
      can_view_all_data: false,
    },
    language: 'zh',
    is_active: true,
  },
  {
    id: 5,
    company_id: 1,
    account_number: 'worker003',
    password: '$2b$10$Ms09bOplSqGLqPjVrGB84OJ5AjBGWnTUXGzbdIIPgtHqS1EvMzJWy',
    name: '王五',
    role: 'OTHER',
    permissions: {
      can_manage_users: false,
      can_manage_machines: false,
      can_manage_roster: false,
      can_upload_data: true,
      can_delete_data: false,
      can_view_audit: false,
      can_view_all_data: false,
    },
    language: 'zh',
    is_active: true,
  },
];

// ============ MACHINES ============
// Generate machines: 301-309, 401-409, 501-509, 601-609, 701-709
export const machines = [
  // 300 series
  { id: 1, company_id: 1, machine_code: '301', machine_name: '喷气机台 301', status: 'active' },
  { id: 2, company_id: 1, machine_code: '302', machine_name: '喷气机台 302', status: 'active' },
  { id: 3, company_id: 1, machine_code: '303', machine_name: '喷气机台 303', status: 'active' },
  { id: 4, company_id: 1, machine_code: '304', machine_name: '喷气机台 304', status: 'active' },
  { id: 5, company_id: 1, machine_code: '305', machine_name: '喷气机台 305', status: 'active' },
  { id: 6, company_id: 1, machine_code: '306', machine_name: '喷气机台 306', status: 'maintenance' },
  { id: 7, company_id: 1, machine_code: '307', machine_name: '喷气机台 307', status: 'active' },
  { id: 8, company_id: 1, machine_code: '308', machine_name: '喷气机台 308', status: 'active' },
  { id: 9, company_id: 1, machine_code: '309', machine_name: '喷气机台 309', status: 'active' },
  // 400 series
  { id: 10, company_id: 1, machine_code: '401', machine_name: '喷气机台 401', status: 'active' },
  { id: 11, company_id: 1, machine_code: '402', machine_name: '喷气机台 402', status: 'active' },
  { id: 12, company_id: 1, machine_code: '403', machine_name: '喷气机台 403', status: 'active' },
  { id: 13, company_id: 1, machine_code: '404', machine_name: '喷气机台 404', status: 'offline' },
  { id: 14, company_id: 1, machine_code: '405', machine_name: '喷气机台 405', status: 'active' },
  { id: 15, company_id: 1, machine_code: '406', machine_name: '喷气机台 406', status: 'active' },
  { id: 16, company_id: 1, machine_code: '407', machine_name: '喷气机台 407', status: 'active' },
  { id: 17, company_id: 1, machine_code: '408', machine_name: '喷气机台 408', status: 'active' },
  { id: 18, company_id: 1, machine_code: '409', machine_name: '喷气机台 409', status: 'active' },
  // 500 series
  { id: 19, company_id: 1, machine_code: '501', machine_name: '喷气机台 501', status: 'active' },
  { id: 20, company_id: 1, machine_code: '502', machine_name: '喷气机台 502', status: 'active' },
  { id: 21, company_id: 1, machine_code: '503', machine_name: '喷气机台 503', status: 'active' },
  { id: 22, company_id: 1, machine_code: '504', machine_name: '喷气机台 504', status: 'active' },
  { id: 23, company_id: 1, machine_code: '505', machine_name: '喷气机台 505', status: 'active' },
  { id: 24, company_id: 1, machine_code: '506', machine_name: '喷气机台 506', status: 'active' },
  { id: 25, company_id: 1, machine_code: '507', machine_name: '喷气机台 507', status: 'active' },
  { id: 26, company_id: 1, machine_code: '508', machine_name: '喷气机台 508', status: 'active' },
  { id: 27, company_id: 1, machine_code: '509', machine_name: '喷气机台 509', status: 'active' },
  // 600 series
  { id: 28, company_id: 1, machine_code: '601', machine_name: '喷气机台 601', status: 'active' },
  { id: 29, company_id: 1, machine_code: '602', machine_name: '喷气机台 602', status: 'active' },
  { id: 30, company_id: 1, machine_code: '603', machine_name: '喷气机台 603', status: 'active' },
  { id: 31, company_id: 1, machine_code: '604', machine_name: '喷气机台 604', status: 'active' },
  { id: 32, company_id: 1, machine_code: '605', machine_name: '喷气机台 605', status: 'active' },
  { id: 33, company_id: 1, machine_code: '606', machine_name: '喷气机台 606', status: 'active' },
  { id: 34, company_id: 1, machine_code: '607', machine_name: '喷气机台 607', status: 'active' },
  { id: 35, company_id: 1, machine_code: '608', machine_name: '喷气机台 608', status: 'active' },
  { id: 36, company_id: 1, machine_code: '609', machine_name: '喷气机台 609', status: 'active' },
  // 700 series
  { id: 37, company_id: 1, machine_code: '701', machine_name: '喷气机台 701', status: 'active' },
  { id: 38, company_id: 1, machine_code: '702', machine_name: '喷气机台 702', status: 'active' },
  { id: 39, company_id: 1, machine_code: '703', machine_name: '喷气机台 703', status: 'active' },
  { id: 40, company_id: 1, machine_code: '704', machine_name: '喷气机台 704', status: 'active' },
  { id: 41, company_id: 1, machine_code: '705', machine_name: '喷气机台 705', status: 'active' },
  { id: 42, company_id: 1, machine_code: '706', machine_name: '喷气机台 706', status: 'active' },
  { id: 43, company_id: 1, machine_code: '707', machine_name: '喷气机台 707', status: 'active' },
  { id: 44, company_id: 1, machine_code: '708', machine_name: '喷气机台 708', status: 'active' },
  { id: 45, company_id: 1, machine_code: '709', machine_name: '喷气机台 709', status: 'active' },
];

// ============ SAMPLE PRODUCTION LOGS ============
export const productionLogs = [
  {
    id: 1,
    company_id: 1,
    machine_id: 1, // Machine 301
    log_date: '2025-10-27',
    log_time: '07:00',
    shift: 'A',
    custom_data: {
      position: null,
      output: 118.02,
      weft_count: 315.98,
      efficiency: 63.9,
      defect_short_weft: 68,
      defect_long_weft: 7,
      defect_broken_warp: 7,
      defect_left_edge: 0,
      defect_right_edge: 0,
      defect_waste_edge: 0,
      defect_weft_storage: 2,
    },
    uploaded_by: 2,
  },
  {
    id: 2,
    company_id: 1,
    machine_id: 1, // Machine 301
    log_date: '2025-10-27',
    log_time: '19:00',
    shift: 'B',
    custom_data: {
      position: null,
      output: 120.57,
      weft_count: 322.82,
      efficiency: 64.1,
      defect_short_weft: 39,
      defect_long_weft: 11,
      defect_broken_warp: 17,
      defect_left_edge: 0,
      defect_right_edge: 0,
      defect_waste_edge: 0,
      defect_weft_storage: 0,
    },
    uploaded_by: 2,
  },
  {
    id: 3,
    company_id: 1,
    machine_id: 1, // Machine 301
    log_date: '2025-10-28',
    log_time: '07:00',
    shift: 'A',
    custom_data: {
      position: null,
      output: 98.89,
      weft_count: 264.75,
      efficiency: 62.8,
      defect_short_weft: 55,
      defect_long_weft: 13,
      defect_broken_warp: 8,
      defect_left_edge: 0,
      defect_right_edge: 0,
      defect_waste_edge: 0,
      defect_weft_storage: 0,
    },
    uploaded_by: 2,
  },
  {
    id: 4,
    company_id: 1,
    machine_id: 2, // Machine 302
    log_date: '2025-10-27',
    log_time: '07:00',
    shift: 'A',
    custom_data: {
      position: null,
      output: 95.50,
      weft_count: 280.00,
      efficiency: 72.5,
      defect_short_weft: 12,
      defect_long_weft: 3,
      defect_broken_warp: 5,
      defect_left_edge: 0,
      defect_right_edge: 0,
      defect_waste_edge: 0,
      defect_weft_storage: 1,
    },
    uploaded_by: 2,
  },
  {
    id: 5,
    company_id: 1,
    machine_id: 3, // Machine 303
    log_date: '2025-10-27',
    log_time: '07:00',
    shift: 'A',
    custom_data: {
      position: null,
      output: 145.20,
      weft_count: 388.50,
      efficiency: 78.2,
      defect_short_weft: 25,
      defect_long_weft: 8,
      defect_broken_warp: 3,
      defect_left_edge: 0,
      defect_right_edge: 0,
      defect_waste_edge: 0,
      defect_weft_storage: 0,
    },
    uploaded_by: 2,
  },
];

// ============ SAMPLE ROSTER ============
export const roster = [
  {
    id: 1,
    company_id: 1,
    user_id: 3, // 張三
    machine_id: 1, // Machine 301
    shift: 'A',
    position: '一岗',
    start_date: '2025-10-01',
    end_date: null,
    updated_by: 2,
  },
  {
    id: 2,
    company_id: 1,
    user_id: 4, // 李四
    machine_id: 1, // Machine 301
    shift: 'B',
    position: '一岗',
    start_date: '2025-10-01',
    end_date: null,
    updated_by: 2,
  },
  {
    id: 3,
    company_id: 1,
    user_id: 5, // 王五
    machine_id: 2, // Machine 302
    shift: 'A',
    position: '一岗',
    start_date: '2025-10-01',
    end_date: null,
    updated_by: 2,
  },
];

// ============ EXPORTS ============
export { companies as company };