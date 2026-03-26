import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

const fetchFarmers = async () => {
  const res = await api.get('/farmers');
  return res.data;
};

const Farmers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data, isLoading, isError } = useQuery({
    queryKey: ['farmers'],
    queryFn: fetchFarmers
  });

  const farmerList = Array.isArray(data) ? data : data?.items ?? [];

  const filteredFarmers = farmerList.filter((farmer: any) =>
    (farmer.name || farmer.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (farmer.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-900 border-green-200';
      case 'inactive':
        return 'bg-red-100 text-red-900 border-red-200';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading farmers...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg bg-red-50 border-l-4 border-red-600 p-4 text-red-800">
        <p className="font-semibold">Failed to load farmers</p>
        <p className="text-sm mt-1">Please try refreshing the page</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Farmers</h1>
        <p className="text-gray-600 mt-2">Manage and view all registered farmers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow border-t-4 border-blue-600 p-6">
          <p className="text-gray-600 text-sm font-medium">Total Farmers</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{farmerList.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow border-t-4 border-green-600 p-6">
          <p className="text-gray-600 text-sm font-medium">Active Farmers</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">
            {farmerList.filter((f: any) => f.supplyStatus === 'active').length}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow p-6">
        <input
          type="text"
          placeholder="Search by farmer name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
        />
      </div>

      {/* Farmers Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Farmer Directory ({filteredFarmers.length})</h2>
        </div>

        {filteredFarmers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="hidden md:table-header-group bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Route</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Village</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Supply Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredFarmers.map((farmer: any) => (
                  <tr key={farmer.id} className="hover:bg-gray-50 transition-colors block md:table-row border md:border-0 border-gray-200 mb-4 md:mb-0 p-4 md:p-0">
                    <td className="block md:table-cell px-4 py-4 text-gray-900 before:content-['Name:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                      <p className="font-semibold text-gray-900">{farmer.name || farmer.fullName || 'N/A'}</p>
                    </td>
                    <td className="block md:table-cell px-4 py-4 text-gray-600 before:content-['Route:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                      {farmer.route || '-'}
                    </td>
                    <td className="block md:table-cell px-4 py-4 text-gray-600 before:content-['Village:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                      {farmer.village || '-'}
                    </td>
                    <td className="block md:table-cell px-4 py-4 before:content-['Status:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(farmer.supplyStatus)}`}>
                        {farmer.supplyStatus || 'N/A'}
                      </span>
                    </td>
                    <td className="block md:table-cell px-4 py-4 text-gray-600 text-sm before:content-['Contact:'] before:font-bold before:text-gray-600 before:block md:before:none before:mb-2">
                      {farmer.contactPhone || farmer.email || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-gray-900 font-medium">No farmers found</p>
            <p className="text-gray-600 text-sm mt-1">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Farmers;
