import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">404 Not Found</h1>
    <p className="mt-2">The page you requested does not exist.</p>
    <Link to="/dashboard" className="mt-4 inline-block text-blue-600 hover:underline">
      Back to dashboard
    </Link>
  </div>
);

export default NotFound;
