// app/login/page.tsx
import { Suspense } from 'react';
import LoginFormWrapper from '@/app/ui/login-form-wrapper';
import LanguageSwitcher from '@/app/ui/language-switcher';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function LoginPage() {
  const companyName = process.env.NEXT_PUBLIC_APP_NAME || 'FactorySight';

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 p-6">
      {/* Language Switcher - Top Right */}
      <div className="absolute top-6 right-6">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-4 shadow-lg">
            <BuildingOfficeIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className={`${lusitana.className} text-3xl font-bold text-gray-900`}>
            {companyName}
          </h1>
          <p className="text-gray-600 mt-2 text-center">
            Factory Production Management System
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-200">
          <Suspense fallback={
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          }>
            <LoginFormWrapper />
          </Suspense>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            © 2024 {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
