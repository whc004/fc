// app/page.tsx
// Page 1: Landing Page - Region, Company Code, Language Selection

import Link from 'next/link';
import { GlobeAltIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import CompanyForm from '@/app/ui/company-form';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4">
            <BuildingOfficeIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className={`${lusitana.className} text-3xl font-bold text-gray-900`}>
            FactorySight
          </h1>
          <p className="text-gray-600 mt-2 text-center">
            工厂生产管理系统
          </p>
          <p className="text-gray-500 text-sm">
            Factory Production Management
          </p>
        </div>

        {/* Company Selection Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <CompanyForm />
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8">
          © 2025 FactorySight. All rights reserved.
        </p>
      </div>
    </main>
  );
}
