// app/ui/login-form.tsx
'use client';

import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';
import {
  UserIcon,
  KeyIcon,
  ExclamationCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { Button } from './button';
import { content, type Language } from '@/app/lib/content';

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  // Get language from env or default to 'zh'
  const lang: Language = (process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE as Language) || 'zh';
  const t = content[lang];

  return (
    <form action={formAction} className="space-y-4">

      {/* Account Number */}
      <div>
        <label
          className="block text-sm font-medium text-gray-700 mb-2"
          htmlFor="accountNumber"
        >
          {t.login.accountLabel}
        </label>
        <div className="relative">
          <input
            className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            id="accountNumber"
            type="text"
            name="accountNumber"
            placeholder={t.login.accountPlaceholder}
            required
            autoComplete="username"
          />
          <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Password */}
      <div>
        <label
          className="block text-sm font-medium text-gray-700 mb-2"
          htmlFor="password"
        >
          {t.login.passwordLabel}
        </label>
        <div className="relative">
          <input
            className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            id="password"
            type="password"
            name="password"
            placeholder={t.login.passwordPlaceholder}
            required
            minLength={6}
            autoComplete="current-password"
          />
          <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
          <ExclamationCircleIcon className="h-5 w-5" />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        className="w-full mt-6"
        aria-disabled={isPending}
      >
        {isPending ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {t.login.loggingIn}
          </span>
        ) : (
          <span className="flex items-center justify-center">
            {t.login.loginButton}
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </span>
        )}
      </Button>
    </form>
  );
}
