import { Route, Routes, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import ChangePassword from './pages/ChangePassword';
import Dashboard from './pages/Dashboard';
import Farmers from './pages/Farmers';
import Deliveries from './pages/Deliveries';
import Complaints from './pages/Complaints';
import ExtensionVisits from './pages/ExtensionVisits';
import Alerts from './pages/Alerts';
import Users from './pages/Users';
import StaffPerformance from './pages/StaffPerformance';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import RoleProtectedRoute from './components/RoleProtectedRoute';
import Layout from './components/Layout';

const App = () => {
  return (
    <>
      <Toaster 
        position="top-right" 
        theme="light"
        richColors
        closeButton
        expand
      />
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/change-password" element={<ChangePassword />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/farmers" element={<Farmers />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/extension-visits" element={<ExtensionVisits />} />
          <Route path="/alerts" element={<Alerts />} />

          <Route element={<RoleProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/users" element={<Users />} />
            <Route path="/staff-performance" element={<StaffPerformance />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
    </>
  );
};

export default App;
