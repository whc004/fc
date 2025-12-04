'use client';

import { useState } from 'react';
import { UserPermissions } from '@/app/lib/definitions';

type PermissionsEditorProps = {
  userId: number;
  userName: string;
  currentPermissions: UserPermissions;
  onSave: (userId: number, permissions: UserPermissions) => Promise<void>;
  isCEO?: boolean; // Only CEO can edit permissions
};

export default function PermissionsEditor({
  userId,
  userName,
  currentPermissions,
  onSave,
  isCEO = false,
}: PermissionsEditorProps) {
  const [permissions, setPermissions] = useState<UserPermissions>(currentPermissions);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const permissionLabels: { key: keyof UserPermissions; label: string; description: string }[] = [
    {
      key: 'can_manage_users',
      label: 'Manage Users',
      description: 'Create, edit, and delete user accounts',
    },
    {
      key: 'can_manage_machines',
      label: 'Manage Machines',
      description: 'Configure machine settings and status',
    },
    {
      key: 'can_manage_roster',
      label: 'Manage Roster',
      description: 'Assign workers to machines and shifts',
    },
    {
      key: 'can_upload_data',
      label: 'Upload Data',
      description: 'Upload CSV production data',
    },
    {
      key: 'can_delete_data',
      label: 'Delete Data',
      description: 'Delete production records',
    },
    {
      key: 'can_view_audit',
      label: 'View Audit Log',
      description: 'Access system audit logs',
    },
    {
      key: 'can_view_all_data',
      label: 'View All Data',
      description: 'View data from all machines and users',
    },
  ];

  const handleToggle = (key: keyof UserPermissions) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setMessage(''); // Clear message when making changes
  };

  const handleSave = async () => {
    if (!isCEO) return;

    setIsSaving(true);
    setMessage('');

    try {
      await onSave(userId, permissions);
      setMessage('✅ Permissions updated successfully');
    } catch (error) {
      setMessage('❌ Failed to update permissions');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isCEO) {
    // Read-only view for non-CEO users
    return (
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold mb-3">Your Permissions</h3>
        <div className="space-y-2">
          {permissionLabels.map(({ key, label }) => (
            <div key={key} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={!!currentPermissions[key]}
                disabled
                className="rounded text-blue-600"
              />
              <span className="text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Edit Permissions: {userName}
        </h3>
        <p className="text-sm text-gray-500">
          Control what features this user can access
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {permissionLabels.map(({ key, label, description }) => (
          <label
            key={key}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={!!permissions[key]}
              onChange={() => handleToggle(key)}
              className="mt-1 rounded text-blue-600 focus:ring-blue-500"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900">{label}</div>
              <div className="text-sm text-gray-500">{description}</div>
            </div>
          </label>
        ))}
      </div>

      {message && (
        <div
          className={`mb-4 p-3 rounded-lg text-sm ${
            message.includes('✅')
              ? 'bg-green-50 text-green-800'
              : 'bg-red-50 text-red-800'
          }`}
        >
          {message}
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save Permissions'}
        </button>
        <button
          onClick={() => {
            setPermissions(currentPermissions);
            setMessage('');
          }}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
