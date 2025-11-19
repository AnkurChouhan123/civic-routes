import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, ADMIN_EMAIL } from "../supabase";
import { motion } from "framer-motion";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { showToast } = useToast();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();

    if (mode === "login") {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        showToast(error.message, "error");
        return;
      }

      showToast("Login successful!", "success");

      if (email === ADMIN_EMAIL) navigate("/admin");
      else navigate("/user");
    } else {
      const { error } = await supabase.auth.signUp({ email, password });

      if (error) {
        showToast(error.message, "error");
        return;
      }

      showToast("Account created successfully!", "success");
      setMode("login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="card max-w-md w-full"
      >
        <h1 className="text-center text-2xl font-bold mb-2">Civic Routes</h1>
        <p className="text-center mb-6 text-gray-500 dark:text-gray-400">
          Complaint Management Portal
        </p>

        <div className="flex mb-6 rounded-lg overflow-hidden border dark:border-slate-700">
          <button
            className={`w-1/2 py-2 ${
              mode === "login" ? "bg-indigo-600 text-white" : "bg-gray-200 dark:bg-slate-700 dark:text-gray-200"
            }`}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={`w-1/2 py-2 ${
              mode === "signup" ? "bg-indigo-600 text-white" : "bg-gray-200 dark:bg-slate-700 dark:text-gray-200"
            }`}
            onClick={() => setMode("signup")}
          >
            Sign Up
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleAuth}>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div>
            <label className="label">Password</label>
            <input className="input" type="password" onChange={(e) => setPassword(e.target.value)} />
          </div>

          <motion.button whileTap={{ scale: 0.95 }} className="btn btn-primary w-full">
            {mode === "login" ? "Login" : "Create Account"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
