
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import LandingPage from './LandingPage/LandingPage';
import Login       from './LandingPage/Login';
import Register    from './LandingPage/Register';
import NotFound    from './Components/NotFound';
import CreateCase  from './Home/CreateCase';
import AdminDashboard from './Dashboard/AdminDashboard';
import JudgeDashboard from './Dashboard/JudgeDashboard';
import { Home } from './Home/Home';
import MyCases from './Home/MyCases';
import Hearing from './Home/Hearings';
import Judgment from './Dashboard/components/Judgement';
import Profile from './Home/Profile';
import DocumentManager from './Home/DocumentManager';
import DocumentManagerWithCalendar from './Home/DocumentManagerWithCalendar';
import { OfficerDashboard } from './Dashboard/OfficerDashboard';

const RequireAuth = ({ allowedRoles, children }) => {
  const token = localStorage.getItem('token');
  const role  = localStorage.getItem('role');

  if (!token) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl">
        ❌ You are not authorized to view this page.
      </div>
    );
  }
  return children;
};

const App = () => (
  <Router>
    <Routes>
      {/* public */}
      <Route path="/"         element={<LandingPage />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* dashboards */}
      <Route
        path="/admin-dashboard"
        element={
          <RequireAuth allowedRoles={['ROLE_ADMIN']}>
            <AdminDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/judge-dashboard"
        element={
          <RequireAuth allowedRoles={['ROLE_JUDGE']}>
            <JudgeDashboard />
          </RequireAuth>
        }
      />
<Route
        path="/officer-dashboard"
        element={
          <RequireAuth allowedRoles={['ROLE_OFFICER']}>
            <OfficerDashboard/>
          </RequireAuth>
        }
      />
      {/* normal home for any logged‑in user */}
      <Route
        path="/home"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <Home />
          </RequireAuth>
        }
      />

      {/* now open CreateCase to ROLE_USER too */}
      <Route
        path="/createcase"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <CreateCase />
          </RequireAuth>
        }
      />
       <Route
        path="/mycases"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <MyCases />
          </RequireAuth>
        }
      />
      <Route
        path="/hearings"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <Hearing />
          </RequireAuth>
        }
      />
      <Route
        path="/judgement"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <Judgment/>
          </RequireAuth>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <Profile/>
          </RequireAuth>
        } 
      />
      <Route
        path="/calendarview"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <DocumentManagerWithCalendar/>
          </RequireAuth>
        } 
      />

<Route
        path="/documents"
        element={
          <RequireAuth allowedRoles={['ROLE_USER','ROLE_JUDGE','ROLE_ADMIN']}>
            <DocumentManager/>
          </RequireAuth>
        }
        
      />

      {/* fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

export default App;
