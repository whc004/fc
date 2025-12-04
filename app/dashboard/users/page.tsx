import { auth } from '@/auth';
import { fetchUsers } from '@/app/lib/data';
import { redirect } from 'next/navigation';
import UserManagementClient from './user-management-client';

export default async function UsersPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const currentUserId = Number(session.user.id);
  const isCEO = (session.user as any).role === 'STAR';
  const hasPermission = (session.user as any).permissions?.can_manage_users;

  // Only CEO or users with can_manage_users permission can access this page
  if (!isCEO && !hasPermission) {
    redirect('/dashboard');
  }

  const users = await fetchUsers();

  return (
    <UserManagementClient
      users={users}
      currentUserId={currentUserId}
      isCEO={isCEO}
    />
  );
}
