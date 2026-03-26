import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../api/api';
import { toast } from 'sonner';

const fetchUsers = async () => {
  const res = await api.get('/users');
  return res.data;
};

const createUserSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  role: z.enum(['clerk', 'extension_officer', 'admin']),
  region: z.string().optional(),
  contactPhone: z.string().optional()
});

type CreateUserInput = z.infer<typeof createUserSchema>;

const Users = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [createdEmail, setCreatedEmail] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  });

  const { register, handleSubmit, reset, formState } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema)
  });

  const createUserMutation = useMutation({
    mutationFn: async (userData: CreateUserInput) => {
      const res = await api.post('/auth/users', userData);
      return res.data;
    },
    onSuccess: (data) => {
      toast.success('User created successfully!');
      setCreatedPassword(data.temporaryPassword);
      setCreatedEmail(data.user.email);
      reset();
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error || 'Failed to create user';
      toast.error(message);
    }
  });

  const deactivateUserMutation = useMutation({
    mutationFn: async (userId: number) => {
      const res = await api.patch(`/users/${userId}/deactivate`, {});
      return res.data;
    },
    onSuccess: () => {
      toast.success('User deactivated successfully');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setSelectedUser(null);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error || 'Failed to deactivate user';
      toast.error(message);
    }
  });

  const reactivateUserMutation = useMutation({
    mutationFn: async (userId: number) => {
      const res = await api.patch(`/users/${userId}/activate`, {});
      return res.data;
    },
    onSuccess: () => {
      toast.success('User reactivated successfully');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setSelectedUser(null);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error || 'Failed to reactivate user';
      toast.error(message);
    }
  });

  const onSubmit = async (values: CreateUserInput) => {
    await createUserMutation.mutateAsync(values);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-tea-200 border-t-tea-600"></div>
          <p className="mt-4 text-teabrown-600">Loading users...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg bg-red-50 border-l-4 border-red-600 p-4 text-red-800">
        <p className="font-semibold">Failed to load users</p>
        <p className="text-sm mt-1">Please try refreshing the page</p>
      </div>
    );
  }

  const users = Array.isArray(data) ? data : data?.items ?? [];

  const getLastActiveText = (lastLogin: string | null) => {
    if (!lastLogin) return 'Never logged in';
    const date = new Date(lastLogin);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (diffDays === 0 && diffHours === 0) return 'Just now';
    if (diffDays === 0) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-900 border-red-200';
      case 'extension_officer':
        return 'bg-blue-100 text-blue-900 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50';
      case 'inactive':
        return 'text-red-600 bg-red-50';
      case 'pending_first_login':
        return 'text-amber-600 bg-amber-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-2">Manage system users and assign roles</p>
        </div>
        <button
          onClick={() => {
            setShowCreateForm(!showCreateForm);
            setSelectedUser(null);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors w-full sm:w-auto"
        >
          {showCreateForm ? '✕ Cancel' : '+ Create User'}
        </button>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow border-t-4 border-blue-600 p-6">
          <p className="text-gray-600 text-sm font-medium">Total Users</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{users.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow border-t-4 border-green-600 p-6">
          <p className="text-gray-600 text-sm font-medium">Active Users</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{users.filter((u: any) => u.accountStatus === 'active').length}</p>
        </div>
        <div className="bg-white rounded-lg shadow border-t-4 border-amber-600 p-6">
          <p className="text-gray-600 text-sm font-medium">Pending Setup</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{users.filter((u: any) => u.accountStatus === 'pending_first_login').length}</p>
        </div>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <div className="bg-white rounded-lg shadow border-t-4 border-green-500 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Create New User</h2>
            {createdPassword && <span className="text-green-600 text-sm font-semibold">✅ Success!</span>}
          </div>

          {!createdPassword ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                  {formState.errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="john@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                  {formState.errors.email && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Role</label>
                  <select
                    {...register('role')}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    <option value="">Select a role</option>
                    <option value="admin">Admin</option>
                    <option value="extension_officer">Extension Officer</option>
                    <option value="clerk">Clerk</option>
                  </select>
                  {formState.errors.role && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.role.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Region</label>
                  <input
                    type="text"
                    {...register('region')}
                    placeholder="e.g., Central Kenya"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Contact Phone</label>
                  <input
                    type="tel"
                    {...register('contactPhone')}
                    placeholder="0700000000"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={formState.isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 w-full"
              >
                {formState.isSubmitting ? 'Creating...' : 'Create User'}
              </button>
            </form>
          ) : (
            <div className="bg-green-50 rounded-lg p-4">
              <p className="font-semibold text-green-900 mb-3">✅ User Created Successfully!</p>
              <div className="space-y-2 text-sm bg-white rounded p-3 border border-green-200">
                <div>
                  <span className="font-semibold">Email:</span>
                  <code className="ml-2 bg-green-50 px-2 py-1 rounded text-xs font-mono">{createdEmail}</code>
                </div>
                <div>
                  <span className="font-semibold">Temporary Password:</span>
                  <code className="ml-2 bg-green-50 px-2 py-1 rounded text-xs font-mono">{createdPassword}</code>
                </div>
              </div>
              <p className="text-xs mt-3 text-green-700">
                ⚠️ Share these credentials securely. Password expires in 48 hours.
              </p>
              <button
                onClick={() => {
                  setCreatedPassword(null);
                  setCreatedEmail(null);
                  reset();
                }}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors mt-3 w-full"
              >
                Create Another User
              </button>
            </div>
          )}
        </div>
      )}

      {/* User Detail or List */}
      {selectedUser ? (
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-blue-600">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{selectedUser.fullName}</h2>
              <p className="text-gray-600 mt-1">{selectedUser.email}</p>
            </div>
            <button
              onClick={() => setSelectedUser(null)}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              ← Back to List
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profile Info */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-1">Full Name</p>
                  <p className="text-gray-900 font-semibold">{selectedUser.fullName}</p>
                </div>
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-1">Email</p>
                  <p className="text-gray-900 font-semibold break-all">{selectedUser.email}</p>
                </div>
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-1">Contact Phone</p>
                  <p className="text-gray-900 font-semibold">{selectedUser.contactPhone || 'Not provided'}</p>
                </div>
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-1">Region</p>
                  <p className="text-gray-900 font-semibold">{selectedUser.region || 'Not assigned'}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">User ID</p>
                  <p className="text-gray-900 font-semibold">#{selectedUser.userId || selectedUser.id}</p>
                </div>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Account Status</h3>
              <div className="space-y-4">
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-2">Role</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${getRoleColor(selectedUser.role)}`}>
                    {selectedUser.role?.replace(/_/g, ' ').toUpperCase()}
                  </span>
                </div>
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-2">Status</p>
                  <div className={`px-3 py-1 rounded inline-block text-sm font-semibold ${getStatusColor(selectedUser.accountStatus)}`}>
                    ● {selectedUser.accountStatus?.replace(/_/g, ' ').toUpperCase()}
                  </div>
                </div>
                <div className="pb-3 border-b border-gray-200">
                  <p className="text-gray-600 text-sm font-medium mb-1">Last Active</p>
                  <p className="text-gray-900 font-semibold">{getLastActiveText(selectedUser.lastLoginAt)}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Member Since</p>
                  <p className="text-gray-900 font-semibold">
                    {new Date(selectedUser.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                {selectedUser.accountStatus === 'active' ? (
                  <button
                    onClick={() => deactivateUserMutation.mutate(selectedUser.userId || selectedUser.id)}
                    disabled={deactivateUserMutation.isPending}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 w-full"
                  >
                    {deactivateUserMutation.isPending ? 'Deactivating...' : '🔒 Deactivate User'}
                  </button>
                ) : (
                  <button
                    onClick={() => reactivateUserMutation.mutate(selectedUser.userId || selectedUser.id)}
                    disabled={reactivateUserMutation.isPending}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50 w-full"
                  >
                    {reactivateUserMutation.isPending ? 'Reactivating...' : '✅ Reactivate User'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Users Table
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">User Directory</h2>
          </div>

          {users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="hidden md:table-header-group bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">User</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Role</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Region</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Last Active</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user: any) => (
                    <tr key={user.userId || user.id} className="hover:bg-gray-50 transition-colors block md:table-row border[1px] md:border-0 border-gray-200 mb-4 md:mb-0 p-4 md:p-0">
                      <td className="block md:table-cell px-4 py-4 text-gray-900 before:content-['User:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        <div>
                          <p className="font-semibold text-gray-900">{user.fullName}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </td>
                      <td className="block md:table-cell px-4 py-4 text-gray-900 before:content-['Role:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold border ${getRoleColor(user.role)}`}>
                          {user.role?.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="block md:table-cell px-4 py-4 text-gray-600 before:content-['Region:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        {user.region || '-'}
                      </td>
                      <td className="block md:table-cell px-4 py-4 text-gray-900 before:content-['Status:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(user.accountStatus)}`}>
                          <span className={`w-2 h-2 rounded-full ${
                            user.accountStatus === 'active' ? 'bg-green-600' :
                            user.accountStatus === 'inactive' ? 'bg-red-600' :
                            'bg-amber-600'
                          }`}></span>
                          {user.accountStatus?.replace(/_/g, ' ')}
                        </div>
                      </td>
                      <td className="block md:table-cell px-4 py-4 text-gray-600 text-sm before:content-['Last\ Active:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        {getLastActiveText(user.lastLoginAt)}
                      </td>
                      <td className="block md:table-cell px-4 py-4 text-center before:content-['Actions:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                        >
                          View Profile →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-4xl mb-2">👥</p>
              <p className="text-gray-900 font-medium">No users found</p>
              <p className="text-gray-600 text-sm mt-1">Create a user to get started</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Users;