'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GlobeAltIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';

// Define the shape of the props
type CompanyFormProps = {
  lang: 'en' | 'zh';
  setLang: (lang: 'en' | 'zh') => void;
  dict: any; // Contains the text from content.ts
};

export default function CompanyForm({ lang, setLang, dict }: CompanyFormProps) {
  const router = useRouter();
  const [region, setRegion] = useState('cn-east');
  const [companyCode, setCompanyCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!companyCode.trim()) {
      setError(dict.errorEmpty); // Uses dynamic error message
      setLoading(false);
      return;
    }

    sessionStorage.setItem('factorysight_region', region);
    sessionStorage.setItem('factorysight_company', companyCode.trim().toUpperCase());
    sessionStorage.setItem('factorysight_language', lang);

    router.push(`/login?company=${companyCode.trim().toUpperCase()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Region Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <GlobeAltIcon className="w-4 h-4 inline mr-1" />
          {dict.regionLabel}
        </label>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
        >
          {dict.regions.map((opt: any) => (
            <option key={opt.value} value={opt.value}>
              {opt.name}
            </option>
          ))}
        </select>
      </div>

      {/* Company Code Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <BuildingOfficeIcon className="w-4 h-4 inline mr-1" />
          {dict.companyLabel}
        </label>
        <input
          type="text"
          value={companyCode}
          onChange={(e) => setCompanyCode(e.target.value)}
          placeholder={dict.companyPlaceholder}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
          autoComplete="off"
        />
        <p className="text-xs text-gray-500 mt-1">
          {dict.companyNote}
        </p>
      </div>

      {/* Language Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {dict.languageLabel}
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setLang('zh')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              lang === 'zh'
                ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            {dict.langNameZh}
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
              lang === 'en'
                ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            {dict.langNameEn}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 disabled:bg-blue-400 disabled:cursor-not-allowed transition-all shadow-md"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {dict.loading}
          </span>
        ) : (
          dict.continueButton
        )}
      </button>
    </form>
  );
}