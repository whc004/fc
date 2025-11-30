// app/ui/dashboard/sidenav.tsx
import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import { PowerIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { auth, signOut } from '@/auth';

export default async function SideNav() {
  const session = await auth();
  const userName = session?.user?.name || 'User';
  const role = (session?.user as any)?.role || 'OTHER';

  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      {/* Logo */}
      <Link
        className="mb-2 flex h-20 items-end justify-start rounded-md bg-blue-600 p-4 md:h-40"
        href="/dashboard"
      >
        <div className="w-full text-white">
          <div className="flex items-center gap-2">
            <BuildingOfficeIcon className="h-8 w-8" />
            <span className="text-xl font-bold">FactorySight</span>
          </div>
          <p className="text-sm text-blue-100 mt-2 hidden md:block">
            工厂生产管理系统
          </p>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks role={role} />
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
        
        {/* User Info */}
        <div className="hidden md:block p-3 bg-gray-50 rounded-md mb-2">
          <p className="text-sm font-medium text-gray-900">{userName}</p>
          <p className="text-xs text-gray-500">{role === 'STAR' ? 'Administrator' : 'User'}</p>
        </div>

        {/* Sign Out */}
        <form
          action={async () => {
            'use server';
            await signOut();
          }}
        >
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-red-50 hover:text-red-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Sign Out 登出</div>
          </button>
        </form>
      </div>
    </div>
  );
}
