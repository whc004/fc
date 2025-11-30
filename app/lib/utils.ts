// app/lib/utils.ts
// Utility functions for FactorySight

import { OutputByDate } from './definitions';

// Format number with locale
export const formatNumber = (num: number, locale: string = 'zh-CN') => {
  return num.toLocaleString(locale, { maximumFractionDigits: 2 });
};

// Format percentage
export const formatPercentage = (num: number) => {
  return `${num.toFixed(1)}%`;
};

// Format date to local string
export const formatDateToLocal = (
  dateStr: string,
  locale: string = 'zh-CN',
) => {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  const formatter = new Intl.DateTimeFormat(locale, options);
  return formatter.format(date);
};

// Format date to YYYY-MM-DD
export const formatDateISO = (date: Date) => {
  return date.toISOString().split('T')[0];
};

// Get today's date as YYYY-MM-DD
export const getToday = () => {
  return formatDateISO(new Date());
};

// Generate Y-axis labels for output chart
export const generateYAxis = (data: OutputByDate[]) => {
  const yAxisLabels = [];
  const highestRecord = Math.max(...data.map((d) => d.output));
  const topLabel = Math.ceil(highestRecord / 100) * 100;

  for (let i = topLabel; i >= 0; i -= Math.ceil(topLabel / 5)) {
    yAxisLabels.push(formatNumber(i));
  }

  return { yAxisLabels, topLabel };
};

// Generate pagination array
export const generatePagination = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    '...',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    '...',
    totalPages,
  ];
};

// Calculate efficiency status
export const getEfficiencyStatus = (efficiency: number): 'good' | 'warning' | 'bad' => {
  if (efficiency >= 70) return 'good';
  if (efficiency >= 50) return 'warning';
  return 'bad';
};

// Get status color class
export const getStatusColor = (status: 'good' | 'warning' | 'bad' | 'active' | 'maintenance' | 'offline') => {
  const colors = {
    good: 'text-green-600 bg-green-100',
    warning: 'text-yellow-600 bg-yellow-100',
    bad: 'text-red-600 bg-red-100',
    active: 'text-green-600 bg-green-100',
    maintenance: 'text-yellow-600 bg-yellow-100',
    offline: 'text-gray-600 bg-gray-100',
  };
  return colors[status] || 'text-gray-600 bg-gray-100';
};

// Calculate total defects from custom_data
export const calculateTotalDefects = (customData: Record<string, any>): number => {
  return (
    (customData.defect_short_weft || 0) +
    (customData.defect_long_weft || 0) +
    (customData.defect_broken_warp || 0) +
    (customData.defect_left_edge || 0) +
    (customData.defect_right_edge || 0) +
    (customData.defect_waste_edge || 0) +
    (customData.defect_weft_storage || 0)
  );
};

// Shift labels
export const shiftLabels: Record<string, string> = {
  A: '早班 (A)',
  B: '晚班 (B)',
  C: '夜班 (C)',
};

// Get shift label
export const getShiftLabel = (shift: string, locale: string = 'zh') => {
  if (locale === 'en') {
    return {
      A: 'Morning (A)',
      B: 'Evening (B)',
      C: 'Night (C)',
    }[shift] || shift;
  }
  return shiftLabels[shift] || shift;
};

// Permission check helper
export const hasPermission = (
  permissions: Record<string, boolean>,
  permission: string
): boolean => {
  return permissions[permission] === true;
};

// Debounce function for search
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};