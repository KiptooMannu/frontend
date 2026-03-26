import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../api/api';
import { useAuthStore } from '../store/authStore';
import { toast } from 'sonner';

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(4),
    newPassword: z.string().min(6),
    confirmPassword: z.string().min(6)
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword']
  });

type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

const ChangePassword = () => {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema)
  });

  const onSubmit = async (values: ChangePasswordInput) => {
    if (!user) return;

    try {
      await api.post('/auth/change-password', {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword
      });
      toast.success('Password changed successfully');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || 'Change password failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg bg-white p-8 shadow-lg border-t-4 border-blue-600">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900">Change Password</h1>
            <p className="mt-2 text-sm text-gray-600">Update your account security</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Current Password</span>
              <input 
                type="password" 
                {...register('currentPassword')} 
                placeholder="Enter current password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
              />
              {formState.errors.currentPassword && (
                <p className="mt-1 text-xs text-red-600 font-medium">{formState.errors.currentPassword.message}</p>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">New Password</span>
              <input 
                type="password" 
                {...register('newPassword')} 
                placeholder="Enter new password (minimum 6 characters)"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
              />
              {formState.errors.newPassword && (
                <p className="mt-1 text-xs text-red-600 font-medium">{formState.errors.newPassword.message}</p>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Confirm Password</span>
              <input 
                type="password" 
                {...register('confirmPassword')} 
                placeholder="Confirm new password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
              />
              {formState.errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600 font-medium">{formState.errors.confirmPassword.message}</p>
              )}
            </label>

            <button 
              type="submit" 
              disabled={formState.isSubmitting}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 py-2.5 text-sm font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formState.isSubmitting ? 'Updating...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
