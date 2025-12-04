'use client';

import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '@/app/lib/language-context';
import type { Language } from '@/app/lib/content';

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
  };

  return (
    <div className="flex items-center gap-2">
      <GlobeAltIcon className="w-5 h-5 text-gray-500" />
      <div className="flex gap-2">
        <button
          onClick={() => handleLanguageChange('zh')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            language === 'zh'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t.common.langNameZh}
        </button>
        <button
          onClick={() => handleLanguageChange('en')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            language === 'en'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t.common.langNameEn}
        </button>
      </div>
    </div>
  );
}
