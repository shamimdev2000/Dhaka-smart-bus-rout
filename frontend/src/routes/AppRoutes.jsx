import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import Home from "../pages/Home.jsx";
import BusDetails from "../pages/BusDetails.jsx";
import Favorites from "../pages/Favorites.jsx";
import NotFound from "../pages/NotFound.jsx";

import AdminLogin from "../pages/AdminLogin.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import ManageBuses from "../pages/ManageBuses.jsx";
import ManageRoutes from "../pages/ManageRoutes.jsx";
import ManageStations from "../pages/ManageStations.jsx";

const AppRoutes = () => (
  <Routes>
    {/* Public site */}
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/bus/:id" element={<BusDetails />} />
      <Route path="/favorites" element={<Favorites />} />
    </Route>

    {/* Admin auth */}
    <Route path="/admin/login" element={<AdminLogin />} />

    {/* Admin dashboard (protected) */}
    <Route
      path="/admin"
      element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<AdminDashboard />} />
      <Route path="buses" element={<ManageBuses />} />
      <Route path="routes" element={<ManageRoutes />} />
      <Route path="stations" element={<ManageStations />} />
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
