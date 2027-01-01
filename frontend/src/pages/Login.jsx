
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { USER_API } from "../utils/constant";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${USER_API}/login`,formData,{ withCredentials: true });

      if (res.data.success) {
        login(res.data.user);
        toast.success(res.data.message || "Login successful!");
        navigate("/");
      } else {
        toast.error(res.data.message || "Login failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-xl p-6 md:p-8">

        <h2 className="text-3xl font-bold text-white text-center">
          Welcome Back
        </h2>

        <p className="text-zinc-400 text-center mt-2 mb-8">
          Login to your GoShop account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-zinc-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
            />
          </div>

          <div>
            <label className="block text-zinc-300 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn bg-orange-500 hover:bg-orange-600 text-white border-none w-full"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-zinc-400 text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-orange-500 hover:text-orange-400 font-medium"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
