import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../api/api';
import { useAuthStore } from '../store/authStore';
import { AuthResponse } from '../types';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(4, 'Password must be at least 4 chars')
});

type LoginInput = z.infer<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [debugInfo, setDebugInfo] = useState(''); // optional: display debug info

  const { register, handleSubmit, formState } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (values: LoginInput) => {
    // Clear previous debug info
    setDebugInfo('');
    
    try {
      console.group('🔐 Login Attempt');
      console.log('Email:', values.email);
      console.log('API base URL:', api.defaults.baseURL);
      console.log('Full URL:', `${api.defaults.baseURL}/auth/login`);
      
      const res = await api.post<AuthResponse>('/auth/login', values);
      
      console.log('✅ Response status:', res.status);
      console.log('✅ Response data:', res.data);
      console.groupEnd();
      
      const { accessToken, user } = res.data;
      console.log('📝 Setting auth with user:', { userId: user.userId || user.id, email: user.email });
      
      setAuth(user, accessToken);
      console.log('💾 Auth stored, token:', accessToken.substring(0, 20) + '...');

      if (user.isTemporaryPassword) {
        console.log('⚠️ Temporary password detected, redirecting to change-password');
        navigate('/change-password');
      } else {
        console.log('🚀 Redirecting to dashboard');
        navigate('/dashboard');
      }

      toast.success('Logged in successfully');
    } catch (error: any) {
      console.group('❌ Login Error');
      console.error('Full error object:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
        console.error('Response headers:', error.response.headers);
        setDebugInfo(JSON.stringify(error.response.data, null, 2));
      } else if (error.request) {
        console.error('No response received. Request details:', error.request);
        setDebugInfo('No response from server. Check network/CORS.');
      } else {
        console.error('Error message:', error.message);
        setDebugInfo(error.message);
      }
      console.groupEnd();
      
      const message = error?.response?.data?.error || 
                      error?.response?.data?.message || 
                      error?.message || 
                      'Login failed';
      toast.error(message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg bg-white p-8 shadow-lg border-t-4 border-blue-600">
          <div className="mb-8 text-center">
            <h1 className="text-5xl font-bold text-blue-600">🌾</h1>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">Farmer CRM</h2>
            <p className="mt-1 text-sm text-gray-600">Tea Industry Management System</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Email Address</span>
              <input 
                type="email" 
                {...register('email')} 
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
              />
              {formState.errors.email && (
                <p className="mt-1 text-xs text-red-600 font-medium">{formState.errors.email.message}</p>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-gray-900">Password</span>
              <input 
                type="password" 
                {...register('password')} 
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all" 
              />
              {formState.errors.password && (
                <p className="mt-1 text-xs text-red-600 font-medium">{formState.errors.password.message}</p>
              )}
            </label>

            <button 
              type="submit" 
              disabled={formState.isSubmitting}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 py-2.5 text-sm font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formState.isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Debug info - visible only on error */}
          {debugInfo && (
            <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-800 border border-red-200">
              <strong>Debug:</strong>
              <pre className="mt-1 overflow-auto whitespace-pre-wrap">{debugInfo}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;