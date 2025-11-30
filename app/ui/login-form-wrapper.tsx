// app/ui/login-form-wrapper.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import LoginForm from './login-form';

export default function LoginFormWrapper() {
  const searchParams = useSearchParams();
  const [companyCode, setCompanyCode] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const code = searchParams.get('company') || sessionStorage.getItem('factorysight_company') || '';
    setCompanyCode(code);
    
    // Fetch company name from API
    if (code) {
      fetch(`/api/company?code=${code}`)
        .then(res => res.json())
        .then(data => {
          if (data.company_name) {
            setCompanyName(data.company_name);
          }
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  if (loading) {
    return <div className="text-center py-4">Loading company info...</div>;
  }

  if (!companyCode) {
    return (
      <div className="text-center py-4">
        <p className="text-red-600 mb-4">No company selected</p>
        <a href="/" className="text-blue-600 hover:underline">
          Go back to select company
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* Company Info Header */}
      <div className="text-center mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          {companyName || companyCode}
        </h2>
        <p className="text-sm text-gray-500 mt-1">{companyCode}</p>
      </div>

      {/* Login Form */}
      <LoginForm companyCode={companyCode} />
    </div>
  );
}
