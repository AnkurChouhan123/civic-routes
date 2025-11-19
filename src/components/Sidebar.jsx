import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Sidebar() {
  const { dark } = useTheme();

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-64 bg-white dark:bg-slate-800 shadow-xl h-screen fixed left-0 top-0 py-6 border-r border-gray-200 dark:border-slate-700"
    >
      <h2 className="text-xl font-bold px-6 mb-6 dark:text-gray-100">
        Admin Panel
      </h2>

      <nav className="flex flex-col gap-2 px-4 text-gray-700 dark:text-gray-200">
        <NavLink
          to="/admin"
          className="px-4 py-2 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 transition"
        >
          All Complaints
        </NavLink>
      </nav>
    </motion.aside>
  );
}
