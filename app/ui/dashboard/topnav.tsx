'use client';

import { BellIcon } from '@heroicons/react/24/outline';
import LanguageSwitcher from '@/app/ui/language-switcher';
import { useLanguage } from '@/app/lib/language-context';

export default function TopNav({ user }: { user: any }) {
  const { t } = useLanguage();

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          {t.dashboard.title} 👋
        </h2>
        <p className="text-sm text-gray-500">
          {t.dashboard.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
