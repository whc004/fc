'use client';

import { useState } from 'react';
import { User, UserPermissions } from '@/app/lib/definitions';
import { updateUserPermissions } from '@/app/lib/actions';
import { useLanguage } from '@/app/lib/language-context';

type UserManagementClientProps = {
  users: User[];
  currentUserId: number;
  isCEO: boolean;
};

export default function UserManagementClient({
  users,
  currentUserId,
  isCEO,
}: UserManagementClientProps) {
  const { t } = useLanguage();
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [permissions, setPermissions] = useState<UserPermissions>({});
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const permissionLabels: { key: keyof UserPermissions; label: string; labelZh: string; description: string; descriptionZh: string }[] = [
    {
      key: 'can_manage_users',
      label: 'Manage Users',
      labelZh: '管理用户',
      description: 'Create, edit, and delete user accounts',
      descriptionZh: '创建、编辑和删除用户账户',
    },
    {
      key: 'can_manage_machines',
      label: 'Manage Machines',
      labelZh: '管理机台',
      description: 'Configure machine settings and status',
      descriptionZh: '配置机台设置和状态',
    },
    {
      key: 'can_manage_roster',
      label: 'Manage Roster',
      labelZh: '管理排班',
      description: 'Assign workers to machines and shifts',
      descriptionZh: '分配工人到机台和班次',
    },
    {
      key: 'can_upload_data',
      label: 'Upload Data',
      labelZh: '上传数据',
      description: 'Upload CSV production data',
      descriptionZh: '上传CSV生产数据',
    },
    {
      key: 'can_delete_data',
      label: 'Delete Data',
      labelZh: '删除数据',
      description: 'Delete production records',
      descriptionZh: '删除生产记录',
    },
    {
      key: 'can_view_audit',
      label: 'View Audit Log',
      labelZh: '查看审计日志',
      description: 'Access system audit logs',
      descriptionZh: '访问系统审计日志',
    },
    {
      key: 'can_view_all_data',
      label: 'View All Data',
      labelZh: '查看所有数据',
      description: 'View data from all machines and users',
      descriptionZh: '查看所有机台和用户的数据',
    },
  ];

  const handleEdit = (user: User) => {
    setEditingUserId(user.id);
    setPermissions(user.permissions);
    setMessage('');
  };

  const handleToggle = (key: keyof UserPermissions) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setMessage('');
  };

  const handleSave = async (userId: number) => {
    if (!isCEO) return;

    setIsSaving(true);
    setMessage('');

    try {
      const result = await updateUserPermissions(userId, currentUserId, permissions);
      if (result.success) {
        setMessage('✅ ' + (t.common.langNameZh === '中文' ? '权限更新成功' : 'Permissions updated successfully'));
        setEditingUserId(null);
        // Refresh the page to show updated data
        window.location.reload();
      } else {
        setMessage('❌ ' + (result.message || (t.common.langNameZh === '中文' ? '更新权限失败' : 'Failed to update permissions')));
      }
    } catch (error) {
      setMessage('❌ ' + (t.common.langNameZh === '中文' ? '更新权限失败' : 'Failed to update permissions'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingUserId(null);
    setPermissions({});
    setMessage('');
  };

  return (
    <div className="w-full p-4">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">
          {t.users.title}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {t.users.subtitle}
        </p>
      </div>

      <div className="space-y-3">
        {users.map((user) => {
          const isEditing = editingUserId === user.id;
          const currentPermissions = isEditing ? permissions : user.permissions;

          return (
            <div key={user.id} className="border border-gray-200 rounded-lg p-4 bg-white">
              <div className="mb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {user.name}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {t.users.tableHeaders.account}: {user.account_number} | {t.users.tableHeaders.role}: {t.users.roles[user.role]} |
                      {' '}{t.users.tableHeaders.status}: {user.is_active ? (
                        <span className="text-green-600 font-medium">{t.companySelect.active}</span>
                      ) : (
                        <span className="text-red-600 font-medium">{t.companySelect.inactive}</span>
                      )}
                    </p>
                  </div>
                  {user.role === 'STAR' && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
                      {t.users.roles.STAR}
                    </span>
                  )}
                </div>
              </div>

              {user.id === currentUserId ? (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-800 mb-2">
                    {t.common.langNameZh === '中文' ? '这是您的账户，您无法修改自己的权限。' : 'This is your account. You cannot modify your own permissions.'}
                  </p>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-xs mb-1">{t.users.permissions.title}</h3>
                    {permissionLabels.map(({ key, label, labelZh }) => (
                      <div key={key} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={!!currentPermissions[key]}
                          disabled
                          className="rounded text-blue-600"
                        />
                        <span className="text-xs text-gray-700">
                          {t.common.langNameZh === '中文' ? labelZh : label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : user.role === 'STAR' ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-xs text-gray-600">
                    {t.common.langNameZh === '中文' ? 'CEO账户默认拥有所有权限，无法修改。' : 'CEO accounts have all permissions by default and cannot be modified.'}
                  </p>
                </div>
              ) : (
                <div>
                  {!isEditing && isCEO && (
                    <button
                      onClick={() => handleEdit(user)}
                      className="mb-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      {t.common.langNameZh === '中文' ? '编辑权限' : 'Edit Permissions'}
                    </button>
                  )}

                  <div className="space-y-1.5">
                    <h3 className="font-semibold text-xs mb-1">{t.users.permissions.title}</h3>
                    {permissionLabels.map(({ key, label, labelZh, description, descriptionZh }) => (
                      <label
                        key={key}
                        className={`flex items-start gap-2 p-2 rounded-lg ${
                          isEditing && isCEO ? 'hover:bg-gray-50 cursor-pointer' : ''
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!!currentPermissions[key]}
                          onChange={() => isEditing && handleToggle(key)}
                          disabled={!isEditing || !isCEO}
                          className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">
                            {t.common.langNameZh === '中文' ? labelZh : label}
                          </div>
                          <div className="text-xs text-gray-500">
                            {t.common.langNameZh === '中文' ? descriptionZh : description}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>

                  {isEditing && (
                    <>
                      {message && (
                        <div
                          className={`mt-2 mb-2 p-2 rounded-lg text-xs ${
                            message.includes('✅')
                              ? 'bg-green-50 text-green-800'
                              : 'bg-red-50 text-red-800'
                          }`}
                        >
                          {message}
                        </div>
                      )}

                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleSave(user.id)}
                          disabled={isSaving}
                          className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSaving ? (t.common.langNameZh === '中文' ? '保存中...' : 'Saving...') : t.common.save}
                        </button>
                        <button
                          onClick={handleCancel}
                          className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                        >
                          {t.common.cancel}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {users.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          {t.common.langNameZh === '中文' ? '未找到用户' : 'No users found.'}
        </div>
      )}
    </div>
  );
}
