'use client';

import { useLanguage } from '@/app/lib/language-context';

export type TimePeriod = 'today' | 'week' | 'month';

interface TimePeriodSelectorProps {
  value: TimePeriod;
  onChange: (period: TimePeriod) => void;
}

export default function TimePeriodSelector({ value, onChange }: TimePeriodSelectorProps) {
  const { t } = useLanguage();

  const periods: { value: TimePeriod; label: string }[] = [
    { value: 'today', label: t.dashboard.timePeriod.today },
    { value: 'week', label: t.dashboard.timePeriod.week },
    { value: 'month', label: t.dashboard.timePeriod.month },
  ];

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">{t.dashboard.timePeriod.label}:</span>
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
        {periods.map((period) => (
          <button
            key={period.value}
            onClick={() => onChange(period.value)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              value === period.value
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {period.label}
          </button>
        ))}
      </div>
    </div>
  );
}
