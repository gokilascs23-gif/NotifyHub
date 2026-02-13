import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import AdminAddNotification from './pages/AdminAddNotification';
import AdminManageUsers from './pages/AdminManageUsers';
import UserNotificationHistory from './pages/UserNotificationHistory';
import UserDashboard from './pages/UserDashboard';
import UserViewNotification from './pages/UserViewNotification';
import AdminNotificationHistory from './pages/AdminNotificationHistory';
import AdminViewAllHistory from './pages/AdminViewAllHistory';

import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route to Login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* Specific Routes */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/add-notification" element={<AdminAddNotification />} />
          <Route path="/manage-users" element={<AdminManageUsers />} />
          <Route path="/notification-history" element={<UserNotificationHistory />} />
          <Route path="/admin-notifications" element={<AdminNotificationHistory />} />
          <Route path="/view-all-history" element={<AdminViewAllHistory />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/view-notification" element={<UserViewNotification />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
