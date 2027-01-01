
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { ORDER_API } from "../utils/constant";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(ORDER_API, {
        withCredentials: true,
      });

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.put(
        `${ORDER_API}/${id}/status`,
        { status },
        { withCredentials: true }
      );

      if (res.data.success) {
        setOrders((prev) =>
          prev.map((order) =>
            order._id === id
              ? { ...order, status }
              : order
          )
        );

        toast.success("Order status updated!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update status"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-2xl font-bold text-orange-500 mb-8">
          Manage Orders
        </h2>

        {orders.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No orders found.
          </p>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-5"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:justify-between gap-4 border-b border-zinc-800 pb-4">

                  <div>
                    <p className="font-semibold text-lg">
                      Order
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Customer: {order.userId?.name || "Unknown"}
                    </p>

                    <p className="text-sm text-gray-400">
                      Email: {order.userId?.email || "N/A"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-orange-500 font-bold text-xl">
                      ₹{order.totalAmount}
                    </p>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="select select-bordered bg-zinc-900 text-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>

                </div>

                {/* Ordered Products */}
                <div className="mt-4 space-y-4">

                  <h3 className="font-semibold text-orange-500">
                    Ordered Products
                  </h3>

                  {order.items.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex items-center gap-4 bg-zinc-900 p-3 rounded-lg"
                    >
                      <img
                        src={item.productId?.imageUrl}
                        alt={item.productId?.name || "Product"}
                        className="w-16 h-16 object-cover rounded"
                      />

                      <div className="flex-1">
                        <p className="font-medium">
                          {item.productId?.name || "Product unavailable"}
                        </p>

                        <p className="text-sm text-gray-400">
                          Quantity: {item.qty}
                        </p>

                        <p className="text-sm text-gray-400">
                          Price: ₹{item.price}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminOrders;
