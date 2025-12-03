'use client';

import { useState } from 'react';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import CompanyForm from '@/app/ui/company-form';
import { content } from '@/app/lib/content'; // Import the content

export default function HomePage() {
  // 1. Initialize State for Language
  const [currentLang, setCurrentLang] = useState<'en' | 'zh'>('en');

  // 2. Select the correct text dictionary based on state
  const t = content[currentLang].landing;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        
        {/* Header Section (Dynamic Text) */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4 shadow-md">
            <BuildingOfficeIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className={`${lusitana.className} text-3xl font-bold text-gray-900`}>
            {t.appName}
          </h1>
          <p className="text-gray-600 mt-2 text-center text-lg">
            {t.tagline}
          </p>
        </div>

        {/* Form Section - PASSING THE PROPS DOWN */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <CompanyForm 
            lang={currentLang} 
            setLang={setCurrentLang} 
            dict={t} // <--- This fixes the "undefined" error
          />
        </div>

        {/* Footer (Dynamic Text) */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            {t.footer}
          </p>
        </div>

      </div>
    </main>
  );
}