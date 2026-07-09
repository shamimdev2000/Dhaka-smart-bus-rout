import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiSun, FiMoon, FiHeart, FiUser } from "react-icons/fi";
import { toggleDarkMode } from "../redux/slices/uiSlice.js";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const darkMode = useSelector((state) => state.ui.darkMode);

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="w-9 h-9 rounded-xl bg-primary-600 text-white flex items-center justify-center">
            🚌
          </span>
          <span>
            Dhaka <span className="text-primary-600">Smart Bus</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => navigate("/favorites")}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Favorites"
          >
            <FiHeart className="w-5 h-5" />
          </button>
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>
          <Link
            to="/admin/login"
            className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:opacity-90 transition"
          >
            <FiUser className="w-4 h-4" /> Admin
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
