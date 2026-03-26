import React from 'react';

const Complaints = () => (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Complaints</h1>
      <p className="text-gray-600 mt-2">Manage and track farmer complaints and resolutions</p>
    </div>

    {/* Placeholder Content */}
    <div className="bg-white rounded-lg shadow border-t-4 border-red-600 p-12">
      <div className="text-center">
        <p className="text-5xl mb-4">📋</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Complaints Management</h2>
        <p className="text-gray-600 mb-4">Record, track, and resolve complaints from farmers</p>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors">
          + New Complaint
        </button>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
        <h3 className="font-bold text-gray-900 mb-2">🔴 Report Issues</h3>
        <p className="text-gray-600 text-sm">Log and categorize complaints</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
        <h3 className="font-bold text-gray-900 mb-2">⏳ Track Status</h3>
        <p className="text-gray-600 text-sm">Monitor resolution progress</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
        <h3 className="font-bold text-gray-900 mb-2">✅ Resolution</h3>
        <p className="text-gray-600 text-sm">Mark complaints as resolved</p>
      </div>
    </div>
  </div>
);

export default Complaints;
