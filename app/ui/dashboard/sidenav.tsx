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
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { signOut } from 'next-auth/react';

interface NavLink {
  name: string;
  nameCn: string;
  href: string;
  icon: any;
  roles?: string[];
}

const links: NavLink[] = [
  { name: 'Dashboard', nameCn: '仪表板', href: '/dashboard', icon: HomeIcon },
  { name: 'Production', nameCn: '生产记录', href: '/dashboard/production', icon: DocumentTextIcon },
  { name: 'Machines', nameCn: '机台管理', href: '/dashboard/machines', icon: CpuChipIcon },
  { name: 'Upload CSV', nameCn: '上传数据', href: '/dashboard/upload', icon: ArrowUpTrayIcon },
  { name: 'Reports', nameCn: '报表分析', href: '/dashboard/reports', icon: ChartBarIcon },
  { name: 'Users', nameCn: '用户管理', href: '/dashboard/users', icon: UsersIcon, roles: ['STAR'] },
  { name: 'Settings', nameCn: '系统设置', href: '/dashboard/settings', icon: Cog6ToothIcon },
];

export default function SideNav({ user, role }: { user: any; role: string }) {
  const pathname = usePathname();
  const companyName = process.env.NEXT_PUBLIC_APP_NAME || 'FactorySight';

  // Filter links based on role
  const visibleLinks = links.filter(link => {
    if (!link.roles) return true;
    return link.roles.includes(role);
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
            <p className="text-xs text-gray-500">工厂管理系统</p>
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
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <LinkIcon className="w-5 h-5" />
              <div className="flex flex-col">
                <span className="text-sm">{link.name}</span>
                <span className="text-xs text-gray-500">{link.nameCn}</span>
              </div>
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
              {role === 'STAR' ? 'Administrator 管理员' : 'Employee 员工'}
            </p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          <span>Logout 退出</span>
        </button>
      </div>
    </div>
  );
}
