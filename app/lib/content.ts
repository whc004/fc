// app/lib/content.ts
// Centralized multi-language content for FactorySight

export type Language = 'en' | 'zh';

export const content = {
  en: {
    // ============ COMMON ============
    common: {
      appName: "FactorySight",
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      confirm: "Confirm",
      back: "Back",
      next: "Next",
      search: "Search",
      filter: "Filter",
      export: "Export",
      import: "Import",
      logout: "Logout",
      langNameEn: "English",
      langNameZh: "中文",
    },

    // ============ LOGIN PAGE ============
    login: {
      title: "Sign In",
      subtitle: "Factory Production Management System",
      accountLabel: "Account Number",
      accountPlaceholder: "Enter your account number",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      loginButton: "Sign In",
      loggingIn: "Signing in...",
      errorInvalid: "Invalid account number or password",
      errorEmpty: "Please enter both account and password",
      rememberMe: "Remember me",
      forgotPassword: "Forgot password?",
    },

    // ============ COMPANY SELECTION ============
    companySelect: {
      title: "Select Company",
      subtitle: "Choose which company to access",
      noCompanies: "No companies available",
      continueButton: "Continue to Dashboard",
      companyCode: "Code",
      companyName: "Name",
      status: "Status",
      active: "Active",
      inactive: "Inactive",
    },

    // ============ DASHBOARD NAVIGATION ============
    nav: {
      dashboard: "Dashboard",
      production: "Production Logs",
      machines: "Machines",
      roster: "Worker Roster",
      upload: "Upload Data",
      reports: "Reports",
      users: "User Management",
      audit: "Audit Logs",
      settings: "Settings",
    },

    // ============ DASHBOARD HOME ============
    dashboard: {
      title: "Dashboard",
      subtitle: "Production overview and statistics",
      cards: {
        totalMachines: "Total Machines",
        activeMachines: "Active Machines",
        todayOutput: "Today's Output",
        avgEfficiency: "Avg Efficiency",
        totalDefects: "Total Defects",
        lowEfficiency: "Low Efficiency Alerts",
        machinesWorking: "Machines Working",
        machinesIdle: "Machines Idle",
        idleMachines: "Idle Machines",
        workingMachines: "Working Machines",
      },
      charts: {
        outputTrend: "Output Trend (Last 7 Days)",
        efficiencyByMachine: "Efficiency by Machine",
        defectSummary: "Defect Summary",
      },
      recentLogs: "Recent Production Logs",
      viewAll: "View All",
      timePeriod: {
        label: "Time Period",
        today: "Today",
        week: "This Week",
        month: "This Month",
      },
    },

    // ============ PRODUCTION LOGS ============
    production: {
      title: "Production Logs",
      subtitle: "All production records",
      tableHeaders: {
        machine: "Machine",
        date: "Date",
        time: "Time",
        shift: "Shift",
        output: "Output",
        efficiency: "Efficiency",
        defects: "Defects",
        uploadedBy: "Uploaded By",
        actions: "Actions",
      },
      filters: {
        searchPlaceholder: "Search by machine, date, or shift...",
        dateFrom: "From",
        dateTo: "To",
        shift: "Shift",
        allShifts: "All Shifts",
      },
      noData: "No production logs found",
      viewDetails: "View Details",
      deleteConfirm: "Are you sure you want to delete this log?",
    },

    // ============ MACHINES ============
    machines: {
      title: "Machines",
      subtitle: "Machine status and performance",
      tableHeaders: {
        code: "Code",
        name: "Name",
        status: "Status",
        alert: "Alert",
        output: "Total Output",
        efficiency: "Avg Efficiency",
        actions: "Actions",
      },
      status: {
        active: "Active",
        maintenance: "Maintenance",
        offline: "Offline",
      },
      alert: {
        none: "None",
        blue_light: "Blue Light",
        red_light: "Red Light",
      },
      addMachine: "Add Machine",
      editMachine: "Edit Machine",
      deleteMachine: "Delete Machine",
      machineDetails: "Machine Details",
    },

    // ============ ROSTER ============
    roster: {
      title: "Worker Roster",
      subtitle: "Worker shift assignments",
      tableHeaders: {
        worker: "Worker",
        shift: "Shift",
        position: "Position",
        machines: "Assigned Machines",
        startDate: "Start Date",
        endDate: "End Date",
        actions: "Actions",
      },
      addAssignment: "Add Assignment",
      editAssignment: "Edit Assignment",
      deleteConfirm: "Remove this worker assignment?",
      active: "Active",
      ended: "Ended",
    },

    // ============ CSV UPLOAD ============
    upload: {
      title: "Upload Production Data",
      subtitle: "Import CSV file with production logs",
      dragDrop: "Drag and drop your CSV file here",
      or: "or",
      browse: "Browse Files",
      fileSelected: "File selected",
      uploadButton: "Upload",
      uploading: "Uploading...",
      successMessage: "Successfully uploaded {count} records",
      errorMessage: "Upload failed: {error}",
      format: "Expected CSV Format",
      headers: "Required columns (Chinese headers):",
      sampleHeaders: "机台号, 开始日期, 时间, 班次, 岗位, 产量, 纬数（k）, 效率％, 短纬, 长纬, 断经, 左绞边, 右绞边, 废边, 储纬器",
      downloadSample: "Download Sample CSV",
    },

    // ============ USER MANAGEMENT ============
    users: {
      title: "User Management",
      subtitle: "Manage user accounts and permissions",
      tableHeaders: {
        account: "Account",
        name: "Name",
        role: "Role",
        teamType: "Team Type",
        status: "Status",
        createdAt: "Created",
        actions: "Actions",
      },
      addUser: "Add User",
      editUser: "Edit User",
      deleteUser: "Delete User",
      roles: {
        STAR: "Administrator",
        OTHER: "Regular User",
      },
      teamTypes: {
        operator: "Operator",
        maintenance: "Maintenance",
      },
      permissions: {
        title: "Permissions",
        can_manage_users: "Manage Users",
        can_manage_machines: "Manage Machines",
        can_manage_roster: "Manage Roster",
        can_upload_data: "Upload Data",
        can_delete_data: "Delete Data",
        can_view_audit: "View Audit Logs",
        can_view_all_data: "View All Data",
      },
    },

    // ============ AUDIT LOGS ============
    audit: {
      title: "Audit Logs",
      subtitle: "System activity history",
      tableHeaders: {
        timestamp: "Timestamp",
        user: "User",
        action: "Action",
        table: "Table",
        details: "Details",
      },
      actions: {
        UPLOAD_CSV: "Uploaded CSV",
        UPDATE_USER: "Updated User",
        DELETE: "Deleted Record",
        UPDATE_PASSWORD: "Changed Password",
        UPDATE_ROSTER: "Updated Roster",
        CREATE_ROSTER: "Created Roster",
      },
    },

    // ============ DEFECT TYPES ============
    defects: {
      short_weft: "Short Weft",
      long_weft: "Long Weft",
      broken_warp: "Broken Warp",
      left_edge: "Left Edge",
      right_edge: "Right Edge",
      waste_edge: "Waste Edge",
      weft_storage: "Weft Storage",
    },
  },

  zh: {
    // ============ 通用 ============
    common: {
      appName: "工厂生产管理系统",
      loading: "加载中...",
      error: "错误",
      success: "成功",
      cancel: "取消",
      save: "保存",
      delete: "删除",
      edit: "编辑",
      confirm: "确认",
      back: "返回",
      next: "下一步",
      search: "搜索",
      filter: "筛选",
      export: "导出",
      import: "导入",
      logout: "退出登录",
      langNameEn: "English",
      langNameZh: "中文",
    },

    // ============ 登录页面 ============
    login: {
      title: "登录",
      subtitle: "工厂生产管理系统",
      accountLabel: "账号",
      accountPlaceholder: "请输入账号",
      passwordLabel: "密码",
      passwordPlaceholder: "请输入密码",
      loginButton: "登录",
      loggingIn: "登录中...",
      errorInvalid: "账号或密码错误",
      errorEmpty: "请输入账号和密码",
      rememberMe: "记住我",
      forgotPassword: "忘记密码？",
    },

    // ============ 公司选择 ============
    companySelect: {
      title: "选择公司",
      subtitle: "选择要访问的公司",
      noCompanies: "没有可用的公司",
      continueButton: "进入仪表板",
      companyCode: "代码",
      companyName: "名称",
      status: "状态",
      active: "活跃",
      inactive: "停用",
    },

    // ============ 导航菜单 ============
    nav: {
      dashboard: "仪表板",
      production: "生产记录",
      machines: "机台管理",
      roster: "排班管理",
      upload: "上传数据",
      reports: "报表分析",
      users: "用户管理",
      audit: "审计日志",
      settings: "设置",
    },

    // ============ 仪表板首页 ============
    dashboard: {
      title: "仪表板",
      subtitle: "生产概览和统计",
      cards: {
        totalMachines: "机台总数",
        activeMachines: "运行中",
        todayOutput: "今日产量",
        avgEfficiency: "平均效率",
        totalDefects: "总缺陷数",
        lowEfficiency: "低效率警报",
        machinesWorking: "工作中机台",
        machinesIdle: "闲置机台",
        idleMachines: "闲置机台",
        workingMachines: "工作中机台",
      },
      charts: {
        outputTrend: "产量趋势（最近7天）",
        efficiencyByMachine: "各机台效率",
        defectSummary: "缺陷汇总",
      },
      recentLogs: "最近生产记录",
      viewAll: "查看全部",
      timePeriod: {
        label: "时间段",
        today: "今天",
        week: "本周",
        month: "本月",
      },
    },

    // ============ 生产记录 ============
    production: {
      title: "生产记录",
      subtitle: "所有生产数据",
      tableHeaders: {
        machine: "机台",
        date: "日期",
        time: "时间",
        shift: "班次",
        output: "产量",
        efficiency: "效率",
        defects: "缺陷",
        uploadedBy: "上传者",
        actions: "操作",
      },
      filters: {
        searchPlaceholder: "搜索机台、日期或班次...",
        dateFrom: "开始日期",
        dateTo: "结束日期",
        shift: "班次",
        allShifts: "所有班次",
      },
      noData: "暂无生产记录",
      viewDetails: "查看详情",
      deleteConfirm: "确定要删除这条记录吗？",
    },

    // ============ 机台管理 ============
    machines: {
      title: "机台管理",
      subtitle: "机台状态和性能",
      tableHeaders: {
        code: "编号",
        name: "名称",
        status: "状态",
        alert: "警报",
        output: "总产量",
        efficiency: "平均效率",
        actions: "操作",
      },
      status: {
        active: "运行中",
        maintenance: "维护中",
        offline: "停机",
      },
      alert: {
        none: "无",
        blue_light: "蓝灯",
        red_light: "红灯",
      },
      addMachine: "添加机台",
      editMachine: "编辑机台",
      deleteMachine: "删除机台",
      machineDetails: "机台详情",
    },

    // ============ 排班管理 ============
    roster: {
      title: "排班管理",
      subtitle: "员工班次分配",
      tableHeaders: {
        worker: "员工",
        shift: "班次",
        position: "岗位",
        machines: "负责机台",
        startDate: "开始日期",
        endDate: "结束日期",
        actions: "操作",
      },
      addAssignment: "添加排班",
      editAssignment: "编辑排班",
      deleteConfirm: "确定要删除这个排班吗？",
      active: "进行中",
      ended: "已结束",
    },

    // ============ CSV上传 ============
    upload: {
      title: "上传生产数据",
      subtitle: "导入生产记录CSV文件",
      dragDrop: "拖放CSV文件到此处",
      or: "或",
      browse: "浏览文件",
      fileSelected: "已选择文件",
      uploadButton: "上传",
      uploading: "上传中...",
      successMessage: "成功上传 {count} 条记录",
      errorMessage: "上传失败：{error}",
      format: "CSV格式要求",
      headers: "必需列（中文表头）：",
      sampleHeaders: "机台号, 开始日期, 时间, 班次, 岗位, 产量, 纬数（k）, 效率％, 短纬, 长纬, 断经, 左绞边, 右绞边, 废边, 储纬器",
      downloadSample: "下载示例CSV",
    },

    // ============ 用户管理 ============
    users: {
      title: "用户管理",
      subtitle: "管理用户账户和权限",
      tableHeaders: {
        account: "账号",
        name: "姓名",
        role: "角色",
        teamType: "团队类型",
        status: "状态",
        createdAt: "创建时间",
        actions: "操作",
      },
      addUser: "添加用户",
      editUser: "编辑用户",
      deleteUser: "删除用户",
      roles: {
        STAR: "管理员",
        OTHER: "普通用户",
      },
      teamTypes: {
        operator: "操作员",
        maintenance: "维护员",
      },
      permissions: {
        title: "权限",
        can_manage_users: "管理用户",
        can_manage_machines: "管理机台",
        can_manage_roster: "管理排班",
        can_upload_data: "上传数据",
        can_delete_data: "删除数据",
        can_view_audit: "查看审计日志",
        can_view_all_data: "查看所有数据",
      },
    },

    // ============ 审计日志 ============
    audit: {
      title: "审计日志",
      subtitle: "系统活动历史",
      tableHeaders: {
        timestamp: "时间",
        user: "用户",
        action: "操作",
        table: "表",
        details: "详情",
      },
      actions: {
        UPLOAD_CSV: "上传CSV",
        UPDATE_USER: "更新用户",
        DELETE: "删除记录",
        UPDATE_PASSWORD: "修改密码",
        UPDATE_ROSTER: "更新排班",
        CREATE_ROSTER: "创建排班",
      },
    },

    // ============ 缺陷类型 ============
    defects: {
      short_weft: "短纬",
      long_weft: "长纬",
      broken_warp: "断经",
      left_edge: "左绞边",
      right_edge: "右绞边",
      waste_edge: "废边",
      weft_storage: "储纬器",
    },
  },
};

// Helper function to get content by language
export function getContent(lang: Language) {
  return content[lang];
}