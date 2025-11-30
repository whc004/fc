// app/ui/dashboard/nav-links.tsx
'use client';

import {
  HomeIcon,
  DocumentTextIcon,
  CpuChipIcon,
  CalendarDaysIcon,
  ArrowUpTrayIcon,
  UsersIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// All navigation links
const allLinks = [
  { 
    name: 'Dashboard', 
    nameZh: '主页',
    href: '/dashboard', 
    icon: HomeIcon,
    roles: ['STAR', 'OTHER'], // Everyone can see
  },
  {
    name: 'Production',
    nameZh: '生产记录',
    href: '/dashboard/production',
    icon: DocumentTextIcon,
    roles: ['STAR', 'OTHER'],
  },
  {
    name: 'Machines',
    nameZh: '机台',
    href: '/dashboard/machines',
    icon: CpuChipIcon,
    roles: ['STAR', 'OTHER'],
  },
  {
    name: 'Roster',
    nameZh: '排班',
    href: '/dashboard/roster',
    icon: CalendarDaysIcon,
    roles: ['STAR', 'OTHER'],
  },
  {
    name: 'Upload CSV',
    nameZh: '上传数据',
    href: '/dashboard/upload',
    icon: ArrowUpTrayIcon,
    roles: ['STAR', 'OTHER'], // Anyone with upload permission
  },
  // STAR only links
  {
    name: 'Users',
    nameZh: '用户管理',
    href: '/dashboard/users',
    icon: UsersIcon,
    roles: ['STAR'], // Only STAR
  },
  {
    name: 'Audit Log',
    nameZh: '审计日志',
    href: '/dashboard/audit',
    icon: ClipboardDocumentListIcon,
    roles: ['STAR'], // Only STAR
  },
];

export default function NavLinks({ role }: { role: string }) {
  const pathname = usePathname();

  // Filter links based on role
  const links = allLinks.filter(link => link.roles.includes(role));

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        const isActive = pathname === link.href || 
          (link.href !== '/dashboard' && pathname.startsWith(link.href));

        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-blue-50 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-blue-50 text-blue-600': isActive,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <span className="hidden md:block">
              {link.name} <span className="text-gray-400">{link.nameZh}</span>
            </span>
          </Link>
        );
      })}
    </>
  );
}
