import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const MainLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <footer className="py-6 text-center text-sm text-gray-400 border-t border-gray-100 dark:border-gray-800">
      Dhaka Smart Bus Route Finder &copy; {new Date().getFullYear()}
    </footer>
  </div>
);

export default MainLayout;
