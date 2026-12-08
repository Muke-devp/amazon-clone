import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../config/api";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/login", formData);
      if (response.data.token) {
        //Saving the received JWT Token to localStorage
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        //Return to Home Page
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 py-10 px-4">
      {/* Amazon Logo */}
      <Link
        to="/"
        className="mb-6 text-3xl font-bold text-amber-500 tracking-tight"
      >
        amazon<span className="text-slate-800 text-sm">.clone</span>
      </Link>

      <div className="w-full max-w-sm bg-white p-6 rounded-md border border-gray-300 shadow-sm">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-400 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-1.5 border border-gray-400 rounded focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-3 py-1.5 border border-gray-400 rounded focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 py-1.5 rounded text-sm font-semibold shadow-sm focus:outline-none"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <hr className="my-6 border-gray-200" />

        <p className="text-xs text-gray-600 mb-2">New to Amazon?</p>
        <Link
          to="/register"
          className="w-full block text-center bg-gray-200 hover:bg-gray-300 text-slate-900 py-1.5 rounded text-sm font-medium border border-gray-400 shadow-sm"
        >
          Create your Amazon account
        </Link>
      </div>
    </div>
  );
};

export default Login;
