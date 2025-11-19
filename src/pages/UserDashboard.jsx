import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import ImageModal from "../components/ImageModal";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "../context/ToastContext";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);

  // Form States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("Garbage");

  // Image Preview Modal
  const [previewUrl, setPreviewUrl] = useState(null);

  // Load user and complaints
  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return navigate("/");
      setUser(data.user);
      loadComplaints(data.user.id);
    };
    init();
  }, []);

  const loadComplaints = async (id) => {
    const { data } = await supabase
      .from("complaints")
      .select("*")
      .eq("user_id", id)
      .order("created_at", { ascending: false });

    setComplaints(data || []);
  };

  // Create complaint
  const { showToast } = useToast();

  const submitComplaint = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      showToast("Please fill all fields!", "warning");
      return;
    }

    const { error } = await supabase.from("complaints").insert({
      user_id: user.id,
      title,
      description,
      category,
      image_url: imageUrl || null,
    });

    if (error) {
      showToast(error.message, "error");
      return;
    }

    showToast("Complaint submitted successfully!", "success");

    setTitle("");
    setDescription("");
    setImageUrl("");
    setCategory("Garbage");

    loadComplaints(user.id);
  };

  return (
    <>
      <Navbar title="Citizen Dashboard" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-24 max-w-5xl mx-auto px-4 space-y-8"
      >
        {/* Create Complaint */}
        <motion.div whileHover={{ scale: 1.01 }} className="card">
          <h2 className="text-xl font-bold mb-4">Create Complaint</h2>

          <form className="grid gap-4" onSubmit={submitComplaint}>
            {/* Title */}
            <input
              className="input"
              placeholder="Complaint Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* Description */}
            <textarea
              className="input h-28"
              placeholder="Describe the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* Category */}
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Garbage</option>
              <option>Road</option>
              <option>Water</option>
              <option>Electricity</option>
              <option>Drainage</option>
              <option>Street Light</option>
              <option>Other</option>
            </select>

            {/* Image URL */}
            <input
              className="input"
              placeholder="Image URL (optional)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary w-full"
            >
              Submit Complaint
            </motion.button>
          </form>
        </motion.div>

        {/* Complaints List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Your Complaints</h2>

          {complaints.length === 0 && (
            <p className="text-gray-500 dark:text-gray-300">
              No complaints yet.
            </p>
          )}

          {complaints.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.01 }}
              className="card cursor-pointer"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {c.description}
                  </p>

                  {/* Category Tag */}
                  <div className="mt-2 inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-700 text-indigo-800 dark:text-indigo-200 rounded-full text-xs">
                    {c.category}
                  </div>

                  {/* Status */}
                  <div className="mt-2">
                    <StatusBadge status={c.status} />
                  </div>
                </div>

                {/* Image Thumbnail */}
                {c.image_url && (
                  <img
                    src={c.image_url}
                    onClick={() => setPreviewUrl(c.image_url)}
                    className="h-24 w-24 rounded-lg object-cover border dark:border-slate-600 cursor-pointer"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Image Modal */}
      <ImageModal url={previewUrl} close={() => setPreviewUrl(null)} />
    </>
  );
}
