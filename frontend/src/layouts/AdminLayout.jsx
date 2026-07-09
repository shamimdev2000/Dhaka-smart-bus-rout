import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";

const AdminLayout = () => (
  <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <div className="flex-1 p-6 lg:p-8 overflow-x-hidden">
      <Outlet />
    </div>
  </div>
);

export default AdminLayout;
