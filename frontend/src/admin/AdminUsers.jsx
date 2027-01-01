
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {  USER_API } from "../utils/constant";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${USER_API}/users`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setUsers(res.data.users);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading users...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-orange-500">
            Users Directory
          </h2>

          <p className="text-gray-400">
            Total Users:{" "}
            <span className="text-orange-500 font-bold">
              {users.length}
            </span>
          </p>
        </div>

        {users.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No users found.
          </p>
        ) : (
          <div className="overflow-x-auto bg-zinc-950 rounded-xl border border-zinc-800">

            <table className="table text-white">
              <thead>
                <tr className="text-orange-500">
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Registered On</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>

                    <td className="font-medium">
                      {user.name}
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span
                        className={`badge ${
                          user.role === "admin"
                            ? "badge-warning"
                            : "badge-ghost"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminUsers;
