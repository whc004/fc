// app/ui/dashboard/sidenav.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  DocumentTextIcon,
  CpuChipIcon,
  ArrowUpTrayIcon,
  UsersIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  BuildingOfficeIcon,
  ArrowRightStartOnRectangleIcon
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { signOut } from 'next-auth/react';
import { useLanguage } from '@/app/lib/language-context';

interface NavLink {
  key: string;
  href: string;
  icon: any;
  roles?: string[];
  permission?: string;
}

const links: NavLink[] = [
  { key: 'dashboard', href: '/dashboard', icon: HomeIcon },
  { key: 'production', href: '/dashboard/production', icon: DocumentTextIcon },
  { key: 'machines', href: '/dashboard/machines', icon: CpuChipIcon },
  { key: 'upload', href: '/dashboard/upload', icon: ArrowUpTrayIcon, permission: 'can_upload_data' },
  { key: 'reports', href: '/dashboard/reports', icon: ChartBarIcon },
  { key: 'users', href: '/dashboard/users', icon: UsersIcon, roles: ['STAR'], permission: 'can_manage_users' },
  { key: 'settings', href: '/dashboard/settings', icon: Cog6ToothIcon },
];

export default function SideNav({ user, role, permissions }: { user: any; role: string; permissions: Record<string, boolean> }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const companyName = process.env.NEXT_PUBLIC_APP_NAME || 'FactorySight';

  // Filter links based on role and permissions
  const visibleLinks = links.filter(link => {
    // Check role requirement
    if (link.roles && !link.roles.includes(role)) {
      // If role doesn't match, check if user has required permission
      if (!link.permission || !permissions[link.permission]) {
        return false;
      }
    }

    // Check permission requirement
    if (link.permission && !permissions[link.permission]) {
      // Permission required but user doesn't have it, check if user has STAR role
      if (role !== 'STAR') {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Logo Section */}
      <div className="px-6 py-6 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
            <BuildingOfficeIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className={`${lusitana.className} text-lg font-bold text-gray-900`}>
              {companyName}
            </h1>
            <p className="text-xs text-gray-500">{t.login.subtitle}</p>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {visibleLinks.map((link) => {
          const LinkIcon = link.icon;
          const isActive = pathname === link.href ||
            (link.href !== '/dashboard' && pathname.startsWith(link.href));

          return (
            <Link
              key={link.key}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <LinkIcon className="w-5 h-5" />
              <span className="text-sm">{t.nav[link.key as keyof typeof t.nav]}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-600">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {role === 'STAR' ? t.users.roles.STAR : t.users.roles.OTHER}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <ArrowRightStartOnRectangleIcon className="w-5 h-5" />
          <span>{t.common.logout}</span>
        </button>
      </div>
    </div>
  );
}
