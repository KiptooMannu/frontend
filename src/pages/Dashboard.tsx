import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/api';

const fetchDashboard = async () => {
  const res = await api.get('/dashboard');
  return res.data;
};

interface DashboardData {
  topFarmers?: any[];
  complaints?: {
    total: number;
    avg_resolution_hours: number;
    resolved: number;
  };
  alerts?: any[];
  recentSupply?: Array<{ month: string; total_kg: number }>;
}

const Dashboard = () => {
  const { data, isLoading, isError } = useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
    retry: 1,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg bg-red-50 border-l-4 border-red-600 p-4 text-red-800">
        <p className="font-semibold">Failed to load dashboard</p>
        <p className="text-sm mt-1">Please try refreshing the page</p>
      </div>
    );
  }

  const topFarmers = Array.isArray(data?.topFarmers) ? data.topFarmers : [];
  const avgResolution = data?.complaints?.avg_resolution_hours ?? 0;
  const totalComplaints = data?.complaints?.total ?? 0;
  const resolvedCount = data?.complaints?.resolved ?? 0;
  const recentSupply = data?.recentSupply ?? [];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">System Overview & Analytics</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Complaints Card */}
        <div className="bg-white rounded-lg shadow border-t-4 border-blue-600 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Complaints</p>
              <p className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{totalComplaints}</p>
            </div>
            <span className="text-4xl opacity-20">🔔</span>
          </div>
          <p className="text-xs text-green-600 mt-3">✓ {resolvedCount} Resolved</p>
        </div>

        {/* Resolution Time Card */}
        <div className="bg-white rounded-lg shadow border-t-4 border-yellow-600 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Avg Resolution Time</p>
              <p className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{Math.round(avgResolution)}h</p>
            </div>
            <span className="text-4xl opacity-20">⏱️</span>
          </div>
          <p className="text-xs text-gray-600 mt-3">Hours to resolve complaints</p>
        </div>

        {/* Top Farmers Card */}
        <div className="bg-white rounded-lg shadow border-t-4 border-green-600 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Top Farmers</p>
              <p className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{topFarmers.length}</p>
            </div>
            <span className="text-4xl opacity-20">👨‍🌾</span>
          </div>
          <p className="text-xs text-gray-600 mt-3">Active suppliers</p>
        </div>

        {/* Alerts Card */}
        <div className="bg-white rounded-lg shadow border-t-4 border-red-600 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending Alerts</p>
              <p className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{data?.alerts ? data.alerts.length : 0}</p>
            </div>
            <span className="text-4xl opacity-20">⚠️</span>
          </div>
          <p className="text-xs text-red-600 mt-3">Action required</p>
        </div>
      </div>

      {/* Supply Trend Chart */}
      {recentSupply.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Recent Supply Trend</h2>
          <p className="text-gray-600 text-sm mb-4">Monthly delivery volume (kg)</p>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={recentSupply} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="total_kg" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Top Farmers Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Top Suppliers</h2>
        <p className="text-gray-600 text-sm mb-4">Highest volume contributors</p>

        {topFarmers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Farmer Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Route</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Total Supply</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Deliveries</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topFarmers.map((farmer, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-900 font-medium">{farmer.full_name}</td>
                    <td className="px-4 py-3 text-gray-600">{farmer.route}</td>
                    <td className="px-4 py-3 text-right font-semibold text-blue-600">{Number(farmer.total_supply).toLocaleString()} kg</td>
                    <td className="px-4 py-3 text-right text-gray-600">{farmer.deliveries_count}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-block bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-xs font-semibold">
                        {farmer.loyalty_tier}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-600 py-8">No farmer data available</p>
        )}
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Stats */}
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-yellow-500">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-700">Resolution Rate</span>
              <span className="font-bold text-yellow-600">
                {totalComplaints > 0 ? Math.round((resolvedCount / totalComplaints) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-700">Avg Delivery Per Farmer</span>
              <span className="font-bold text-yellow-600">
                {topFarmers.length > 0
                  ? (topFarmers.reduce((sum, f) => sum + (f.avg_delivery || 0), 0) / topFarmers.length).toFixed(1)
                  : 0} kg
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Quality Avg Grade</span>
              <span className="font-bold text-yellow-600">
                {topFarmers.length > 0
                  ? (topFarmers.reduce((sum, f) => sum + (f.avg_quality || 0), 0) / topFarmers.length).toFixed(2)
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-green-500">
          <h3 className="text-xl font-bold text-gray-900 mb-4">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-600"></span>
                <span className="text-gray-700">API Connection</span>
              </div>
              <span className="text-green-600 font-semibold text-sm">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-600"></span>
                <span className="text-gray-700">Database</span>
              </div>
              <span className="text-green-600 font-semibold text-sm">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-600"></span>
                <span className="text-gray-700">All Systems</span>
              </div>
              <span className="text-green-600 font-semibold text-sm">Operational</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;