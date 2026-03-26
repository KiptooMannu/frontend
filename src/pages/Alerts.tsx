import React from 'react';

const Alerts = () => (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Alerts & Notifications</h1>
      <p className="text-gray-600 mt-2">System alerts, warnings, and critical notifications</p>
    </div>

    {/* Placeholder Content */}
    <div className="bg-white rounded-lg shadow border-t-4 border-amber-600 p-12">
      <div className="text-center">
        <p className="text-5xl mb-4">🔔</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Alerts & Notifications</h2>
        <p className="text-gray-600 mb-4">Manage system alerts and critical notifications from farmers and field staff</p>
        <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors">
          + Create Alert
        </button>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
        <h3 className="font-bold text-gray-900 mb-2">🚨 Critical Alerts</h3>
        <p className="text-gray-600 text-sm">High-priority system alerts</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-600">
        <h3 className="font-bold text-gray-900 mb-2">⚠️ Warnings</h3>
        <p className="text-gray-600 text-sm">System warnings and advisories</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
        <h3 className="font-bold text-gray-900 mb-2">ℹ️ Information</h3>
        <p className="text-gray-600 text-sm">General information updates</p>
      </div>
    </div>
  </div>
);

export default Alerts;
