
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ADMIN_API } from "../utils/constant";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${ADMIN_API}/stats`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setStats({
          totalOrders: res.data.totalOrders,
          totalProducts: res.data.totalProducts,
          totalUsers: res.data.totalUsers,
          totalRevenue: res.data.totalRevenue,
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch dashboard statistics"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    { title: "Total Orders", value: stats.totalOrders },
    { title: "Total Products", value: stats.totalProducts },
    { title: "Total Users", value: stats.totalUsers },
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toFixed(2)}`,
    },
  ];

  const controls = [
    {
      title: "+ Add Product",
      path: "/admin/add-product",
      style: "bg-orange-500 hover:bg-orange-600",
    },
    {
      title: "📦 Manage Products",
      path: "/admin/products",
      style: "bg-zinc-700 hover:bg-zinc-600",
    },
    {
      title: "🚚 Manage Orders",
      path: "/admin/orders",
      style: "bg-zinc-700 hover:bg-zinc-600",
    },
    {
      title: "👥 Users Directory",
      path: "/admin/users",
      style: "bg-zinc-700 hover:bg-zinc-600",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8 md:px-10">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-2xl font-bold mb-8">
          Welcome Back, Admin!
        </h2>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statCards.map((stat) => (
            <div
              key={stat.title}
              className="bg-zinc-950 border border-zinc-900 rounded-xl p-7 text-center"
            >
              <h3 className="text-gray-300 font-semibold">
                {stat.title}
              </h3>

              <p className="text-4xl font-bold text-orange-500 mt-6">
                {loading ? "..." : stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Administrative Controls */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 mt-10">
          <h2 className="text-xl font-bold text-orange-500 mb-6">
            Administrative Controls
          </h2>

          <div className="flex flex-wrap gap-4">
            {controls.map((control) => (
              <button
                key={control.path}
                onClick={() => navigate(control.path)}
                className={`${control.style} px-6 py-3 rounded-lg font-semibold transition`}
              >
                {control.title}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
