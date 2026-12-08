import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./Pages/Landing";
import Login from "./Pages/Login";

import Overview from "./Pages/Dashboard/Overview";
import Complaints from "./Pages/Dashboard/Complaints";
import ComplaintDetails from "./Pages/Dashboard/ComplaintDetails";
import RoadCondition from "./Pages/Dashboard/RoadConditions";
import AiPredictions from "./Pages/Dashboard/AIPredictions";
import SmartMap from "./Pages/Dashboard/SmartMap";
import TrafficAnalytics from "./Pages/Dashboard/TrafficAnalytics";
import DssSimulation from "./Pages/Dashboard/DssSimulation";

import DashboardLayout from "./Components/Layout/DashboardLayout";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import UserManagement from "./Pages/Admin/UserManagement";
import SystemData from "./Pages/Admin/SystemData";
import SystemMonitoring from "./Pages/Admin/SystemMonitoring";
import ActivityDetails from "./Pages/Admin/ActivityDetails";

import {
  decisionMakerNavItems,
  decisionMakerPageTitles,
} from "./Data/decisionMakerNavigation";

import { adminNavItems, adminPageTitles } from "./Data/adminNavigation";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <DashboardLayout
            userName="Sara Mahmoud"
            userRole="Decision Maker"
            userInitials="SM"
            navItems={decisionMakerNavItems}
            pageTitles={decisionMakerPageTitles}
          />
        }
      >
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="traffic-analytics" element={<TrafficAnalytics />} />
        <Route path="road-conditions" element={<RoadCondition />} />
        <Route path="ai-predictions" element={<AiPredictions />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="complaints/:id" element={<ComplaintDetails />} />
        <Route path="smart-map" element={<SmartMap />} />
        <Route path="decision-support" element={<DssSimulation />} />
      </Route>

      <Route
        path="/admin"
        element={
          <DashboardLayout
            userName="Mina Ramsis"
            userRole="System Administrator"
            userInitials="MR"
            navItems={adminNavItems}
            pageTitles={adminPageTitles}
            dashboardTitle="Admin Dashboard"
          />
        }
      >
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<AdminDashboard />} />
        <Route path="activity/:id" element={<ActivityDetails />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="system-data" element={<SystemData />} />
        <Route path="system-monitoring" element={<SystemMonitoring />} />
      </Route>
    </Routes>
  );
}
