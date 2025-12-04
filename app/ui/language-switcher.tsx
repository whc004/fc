'use client';

import { useState } from 'react';
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { content, type Language } from '@/app/lib/content';

export default function LanguageSwitcher() {
  const [lang, setLang] = useState<Language>('zh');
  const t = content[lang];

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    // Store in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', newLang);
      window.location.reload(); // Reload to apply language change
    }
  };

  return (
    <div className="flex items-center gap-2">
      <GlobeAltIcon className="w-5 h-5 text-gray-500" />
      <div className="flex gap-2">
        <button
          onClick={() => handleLanguageChange('zh')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            lang === 'zh'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          中文
        </button>
        <button
          onClick={() => handleLanguageChange('en')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            lang === 'en'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          English
        </button>
      </div>
    </div>
  );
}
