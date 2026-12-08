import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../config/api";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  //Tracking Form Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //Sending to Backend when Form Submit is done
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/register", formData);
      if (response.status === 201) {
        //If the registration is successful, directly to the Login page.
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Try again.",
      );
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
        <h1 className="text-2xl font-semibold mb-4">Create account</h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-400 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Your name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-1.5 border border-gray-400 rounded focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none text-sm"
              placeholder="First and last name"
            />
          </div>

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
              placeholder="At least 6 characters"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 py-1.5 rounded text-sm font-semibold shadow-sm focus:outline-none"
          >
            {loading ? "Creating account..." : "Create your Amazon account"}
          </button>
        </form>

        <hr className="my-6 border-gray-200" />

        <p className="text-xs text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
