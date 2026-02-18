import { Routes, Route, Navigate } from "react-router-dom";
import './App.css';

import LoginSelector from "./pages/LoginSelector";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";

import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import RequireUser from "./components/RequireUser";
import RequireAdmin from "./components/RequireAdmin";

function App() {
  return (
    <div className="app">
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LoginSelector />} />

      {/* Login Pages */}
      <Route path="/login/user" element={<UserLogin />} />
      <Route path="/login/admin" element={<AdminLogin />} />

      {/* Protected User Routes */}
      <Route
        path="/todos"
        element={
          <RequireUser>
            <UserDashboard />
          </RequireUser>
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <RequireAdmin>
            <AdminDashboard />
          </RequireAdmin>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </div>
  );
}

export default App;
