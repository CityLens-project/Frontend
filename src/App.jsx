import { Routes, Route, Navigate } from 'react-router-dom'

import Landing from './Pages/Landing'
import Login from './Pages/Login'
import Overview from './Pages/Dashboard/Overview'
import Complaints from './Pages/Dashboard/Complaints'
import ComplaintDetails from './Pages/Dashboard/ComplaintDetails'
import RoadCondition from './Pages/Dashboard/RoadConditions'
import AiPredictions from './Pages/Dashboard/AIPredictions'
import SmartMap from './Pages/Dashboard/SmartMap'
import DashboardLayout from './Components/Layout/DashboardLayout'
import TrafficAnalytics from './Pages/Dashboard/TrafficAnalytics'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import DssSimulation from "./Pages/Dashboard/DssSimulation"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="traffic-analytics" element={<TrafficAnalytics />} />
        <Route path="road-conditions" element={<RoadCondition />} />
        <Route path="ai-predictions" element={<AiPredictions />} />
        <Route path="complaints" element={<Complaints />} />
        <Route
          path="complaints/:id"
          element={<ComplaintDetails />}
        />
        <Route path="smart-map" element={<SmartMap />} />
        <Route path="decision-support" element={<DssSimulation />}/>
      </Route>
    </Routes>
  )
}