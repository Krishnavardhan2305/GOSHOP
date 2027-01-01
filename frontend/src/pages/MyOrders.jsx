
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import { ORDER_API } from "../utils/constant";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(`${ORDER_API}/myorders`, {
                    withCredentials: true,
                });

                setOrders(res.data.orders || []);
            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to fetch orders"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex justify-center items-center">
                <span className="loading loading-spinner loading-lg text-orange-500"></span>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col justify-center items-center px-5">
                <h2 className="text-2xl font-bold text-white">
                    No Orders Yet
                </h2>
                <p className="text-zinc-400 mt-2">
                    You haven't placed any orders yet.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-5 py-10">

            <h1 className="text-3xl font-bold text-white mb-8">
                My Orders
            </h1>

            <div className="space-y-6">

                {orders.map((order) => (
                    <div
                        key={order._id}
                        className="bg-zinc-900 border border-white/10 rounded-xl p-6"
                    >

                        <div className="flex flex-wrap justify-between gap-4 border-b border-white/10 pb-4">

                            <div>
                                <p className="text-zinc-400 text-sm">
                                    Order ID
                                </p>
                                <p className="text-white font-medium break-all">
                                    {order._id}
                                </p>
                            </div>

                            <div>
                                <p className="text-zinc-400 text-sm">
                                    Order Date
                                </p>
                                <p className="text-white">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                            </div>

                            <div>
                                <p className="text-zinc-400 text-sm">
                                    Status
                                </p>
                                <span className="badge badge-warning">
                                    {order.status || "Processing"}
                                </span>
                            </div>

                        </div>

                        {/* Ordered Products */}
                        <div className="py-4 space-y-4">

                            {order.items.map((item, index) => (
                                <div
                                    key={item.productId?._id || index}
                                    className="flex items-center gap-4"
                                >

                                    {item.productId?.imageUrl && (
                                        <img
                                            src={item.productId.imageUrl}
                                            alt={item.productId.name}
                                            className="w-16 h-16 object-contain bg-zinc-800 rounded-lg"
                                        />
                                    )}

                                    <div className="flex-1">
                                        <h3 className="text-white font-medium">
                                            {item.productId?.name || item.name || "Product"}
                                        </h3>

                                        <p className="text-zinc-400 text-sm">
                                            Quantity: {item.qty}
                                        </p>
                                    </div>

                                    <p className="text-orange-500 font-semibold">
                                        ₹{(
                                            (item.price || item.productId?.price || 0) * item.qty
                                        ).toFixed(2)}
                                    </p>

                                </div>
                            ))}

                        </div>

                        {/* Total */}
                        <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                            <span className="text-zinc-400">
                                Total Amount
                            </span>

                            <span className="text-xl font-bold text-orange-500">
                                ₹{Number(order.totalAmount || 0).toFixed(2)}
                            </span>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
};

export default MyOrders;
