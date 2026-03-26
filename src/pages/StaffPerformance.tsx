import React from 'react';

const StaffPerformance = () => (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Staff Performance</h1>
      <p className="text-gray-600 mt-2">Admin-only metrics and performance analytics</p>
    </div>

    {/* Placeholder Content */}
    <div className="bg-white rounded-lg shadow border-t-4 border-purple-600 p-12">
      <div className="text-center">
        <p className="text-5xl mb-4">📈</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Staff Performance Metrics</h2>
        <p className="text-gray-600 mb-4">Analyze and track staff performance across the organization</p>
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors">
          View Report
        </button>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
        <h3 className="font-bold text-gray-900 mb-2">⭐ Performance Scores</h3>
        <p className="text-gray-600 text-sm">Individual and team performance ratings</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
        <h3 className="font-bold text-gray-900 mb-2">📊 Analytics Dashboard</h3>
        <p className="text-gray-600 text-sm">Comprehensive performance data and insights</p>
      </div>
      <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-600">
        <h3 className="font-bold text-gray-900 mb-2">🎯 Goals & Targets</h3>
        <p className="text-gray-600 text-sm">Set and track staff goals and KPIs</p>
      </div>
    </div>
  </div>
);

export default StaffPerformance;
