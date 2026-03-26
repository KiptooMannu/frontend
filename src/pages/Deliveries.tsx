import React from 'react';

const Deliveries = () => (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Deliveries</h1>
      <p className="text-gray-600 mt-2">Daily deliveries management and tracking</p>
    </div>

    {/* Placeholder Content */}
    <div className="bg-white rounded-lg shadow border-t-4 border-blue-600 p-12">
      <div className="text-center">
        <p className="text-5xl mb-4">📦</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Deliveries Module</h2>
        <p className="text-gray-600 mb-4">Track and manage daily deliveries to farmers and distribution centers</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors">
          + Log Delivery
        </button>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
        <h3 className="font-bold text-gray-900 mb-2">📍 Delivery Routes</h3>
        <p className="text-gray-600 text-sm">Manage and optimize delivery routes</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
        <h3 className="font-bold text-gray-900 mb-2">📊 Analytics</h3>
        <p className="text-gray-600 text-sm">View delivery metrics and performance</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
        <h3 className="font-bold text-gray-900 mb-2">⏱️ Scheduling</h3>
        <p className="text-gray-600 text-sm">Schedule and coordinate deliveries</p>
      </div>
    </div>
  </div>
);

export default Deliveries;
