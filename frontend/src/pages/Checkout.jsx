
import React, { useState, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import { AuthContext } from "../context/AuthContext";
import { clearCart } from "../redux/cartSlice";
import { ORDER_API } from "../utils/constant";

const Checkout = () => {
    const { user } = useContext(AuthContext);
    const cartItems = useSelector((state) => state.cart.cartItems);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [address, setAddress] = useState({
        fullName: "",
        street: "",
        city: "",
        postalCode: "",
        country: "",
    });

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );

    const handleChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value,
        });
    };

    const handlePlaceOrder = async (e) => 
    {
        e.preventDefault();

        if (!user) {
            toast.error("Please login first!");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Your cart is empty!");
            navigate("/shop");
            return;
        }

        setLoading(true);

        const toastId = toast.loading("Placing your order...");

        try {
            const orderData = {
                items: cartItems.map((item) => ({
                    productId: item._id,
                    qty: item.qty,
                })),
                address,
                paymentId: null,
            };

            const [res] = await Promise.all([
                axios.post(ORDER_API, orderData, {
                    withCredentials: true,
                }),
                new Promise((resolve) => setTimeout(resolve, 5000)),
            ]);

            if (res.data.success) {
                dispatch(clearCart());

                toast.dismiss(toastId);
                toast.success("Order placed successfully!");

                navigate("/");
            } else {
                toast.dismiss(toastId);
                toast.error(res.data.message || "Failed to place order");
            }

        } catch (error) {
            toast.dismiss(toastId);

            toast.error(
                error.response?.data?.message || "Failed to place order"
            );
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col justify-center items-center">
                <h2 className="text-2xl font-bold text-white">
                    Your cart is empty
                </h2>

                <Link to="/shop" className="text-orange-500 mt-4">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-5 py-10">

            <h1 className="text-3xl font-bold text-white mb-8">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Delivery Address */}
                <div className="lg:col-span-2 bg-zinc-900 border border-white/5 rounded-xl p-6">

                    <h2 className="text-xl font-semibold text-white mb-6">
                        Shipping Address
                    </h2>

                    <form onSubmit={handlePlaceOrder} className="space-y-5">

                        <div>
                            <label className="block text-zinc-300 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={address.fullName}
                                onChange={handleChange}
                                required
                                className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label className="block text-zinc-300 mb-2">
                                Street Address
                            </label>
                            <input
                                type="text"
                                name="street"
                                value={address.street}
                                onChange={handleChange}
                                required
                                className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                                placeholder="Enter street address"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-zinc-300 mb-2">
                                    City
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={address.city}
                                    onChange={handleChange}
                                    required
                                    className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                                    placeholder="Enter city"
                                />
                            </div>

                            <div>
                                <label className="block text-zinc-300 mb-2">
                                    Postal Code
                                </label>
                                <input
                                    type="text"
                                    name="postalCode"
                                    value={address.postalCode}
                                    onChange={handleChange}
                                    required
                                    className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                                    placeholder="Enter postal code"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-zinc-300 mb-2">
                                Country
                            </label>
                            <input
                                type="text"
                                name="country"
                                value={address.country}
                                onChange={handleChange}
                                required
                                className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                                placeholder="Enter country"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn bg-orange-500 hover:bg-orange-600 text-white border-none w-full md:w-auto"
                        >
                            {loading ? "Placing Order..." : "Place Order"}
                        </button>

                    </form>
                </div>

                {/* Order Summary */}
                <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 h-fit">

                    <h2 className="text-xl font-semibold text-white mb-6">
                        Order Summary
                    </h2>

                    {cartItems.map((item) => (
                        <div
                            key={item._id}
                            className="flex justify-between gap-3 mb-4 text-sm"
                        >
                            <span className="text-zinc-400">
                                {item.name} × {item.qty}
                            </span>

                            <span className="text-white">
                                ₹{(item.price * item.qty).toFixed(2)}
                            </span>
                        </div>
                    ))}

                    <div className="border-t border-white/10 pt-4 flex justify-between">
                        <span className="text-white font-semibold">
                            Total
                        </span>

                        <span className="text-orange-500 font-bold text-xl">
                            ₹{totalPrice.toFixed(2)}
                        </span>
                    </div>

                    <p className="text-zinc-500 text-xs mt-4">
                        Payment gateway is temporarily disabled. This is an unpaid test order.
                    </p>

                </div>

            </div>
        </div>
    );
};

export default Checkout;
