// app/login/page.tsx
// Page 2: Login Page

import { Suspense } from 'react';
import LoginFormWrapper from '@/app/ui/login-form-wrapper';
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import Link from 'next/link';

export default function LoginPage() {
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
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <Suspense fallback={<div className="text-center py-4">Loading...</div>}>
            <LoginFormWrapper />
          </Suspense>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link 
            href="/" 
            className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
          >
            ← Back to company selection
          </Link>
        </div>
      </div>
    </main>
  );
}
