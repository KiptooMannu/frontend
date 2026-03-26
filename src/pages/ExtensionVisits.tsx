import React from 'react';

const ExtensionVisits = () => (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Extension Visits</h1>
      <p className="text-gray-600 mt-2">Track and schedule extension officer farm visits</p>
    </div>

    {/* Placeholder Content */}
    <div className="bg-white rounded-lg shadow border-t-4 border-green-600 p-12">
      <div className="text-center">
        <p className="text-5xl mb-4">🚜</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Extension Visits</h2>
        <p className="text-gray-600 mb-4">Monitor extension officer activities and farm visit schedules</p>
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors">
          + Schedule Visit
        </button>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
        <h3 className="font-bold text-gray-900 mb-2">📅 Visit Schedule</h3>
        <p className="text-gray-600 text-sm">Manage and view scheduled visits</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
        <h3 className="font-bold text-gray-900 mb-2">👨‍🌾 Farmer Interactions</h3>
        <p className="text-gray-600 text-sm">Record extension officer-farmer interactions</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
        <h3 className="font-bold text-gray-900 mb-2">📊 Reports</h3>
        <p className="text-gray-600 text-sm">View visit reports and outcomes</p>
      </div>
    </div>
  </div>
);

export default ExtensionVisits;
