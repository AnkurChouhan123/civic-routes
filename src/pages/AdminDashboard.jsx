import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import ImageModal from "../components/ImageModal";
import { supabase, ADMIN_EMAIL } from "../supabase";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "../context/ToastContext";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [preview, setPreview] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user || data.user.email !== ADMIN_EMAIL) return navigate("/");
      setAdmin(data.user);
      loadComplaints();
    };
    init();
  }, []);

  const loadComplaints = async () => {
    const { data } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    setComplaints(data || []);
  };

  const { showToast } = useToast();

  const updateStatus = async (id, status) => {
    const { error } = await supabase
      .from("complaints")
      .update({ status })
      .eq("id", id);

    if (error) {
      showToast("Failed to update status", "error");
      return;
    }

    showToast("Status updated!", "success");
    loadComplaints();
  };

  const filtered =
    filterCategory === "all"
      ? complaints
      : complaints.filter((c) => c.category === filterCategory);

  return (
    <div className="flex">
      <Sidebar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="ml-64 p-8 w-full"
      >
        <h2 className="text-2xl font-bold mb-6">All Complaints</h2>

        <div className="flex items-center gap-3 mb-6">
          <span className="text-sm font-medium">Filter by Category:</span>

          <select
            className="input w-48"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Garbage">Garbage</option>
            <option value="Road">Road</option>
            <option value="Water">Water</option>
            <option value="Electricity">Electricity</option>
            <option value="Drainage">Drainage</option>
            <option value="Street Light">Street Light</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100 dark:bg-slate-700">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Description</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Image</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody className="dark:text-gray-200">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No complaints found.
                  </td>
                </tr>
              )}

              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-t dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                >
                  <td className="p-4">{c.title}</td>
                  <td className="p-4 max-w-xs">{c.description}</td>

                  <td className="p-4">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-700 text-indigo-800 dark:text-indigo-200 rounded-full text-xs font-medium">
                      {c.category}
                    </span>
                  </td>

                  <td className="p-4">
                    <StatusBadge status={c.status} />
                  </td>

                  <td className="p-4">
                    {c.image_url && (
                      <img
                        src={c.image_url}
                        onClick={() => setPreview(c.image_url)}
                        className="h-16 w-16 rounded-lg object-cover cursor-pointer border dark:border-slate-600"
                      />
                    )}
                  </td>

                  <td className="p-4 space-y-1">
                    <button
                      className="btn btn-ghost w-full"
                      onClick={() => updateStatus(c.id, "pending")}
                    >
                      Pending
                    </button>
                    <button
                      className="btn btn-ghost w-full"
                      onClick={() => updateStatus(c.id, "in_progress")}
                    >
                      In Progress
                    </button>
                    <button
                      className="btn btn-primary w-full"
                      onClick={() => updateStatus(c.id, "fixed")}
                    >
                      Fixed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ImageModal url={preview} close={() => setPreview(null)} />
      </motion.main>
    </div>
  );
}
