
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
    increaseQty,
    decreaseQty,
    removeFromCart,
} from "../redux/cartSlice";

const Cart = () => 
    {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems } = useSelector((state) => state.cart);

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
        toast.success("Product removed from cart!");
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col justify-center items-center px-5">
                <h2 className="text-2xl font-bold text-white">
                    Your Cart is Empty
                </h2>

                <p className="text-zinc-400 mt-2">
                    Looks like you haven't added anything yet.
                </p>

                <Link
                    to="/shop"
                    className="btn bg-orange-500 hover:bg-orange-600 text-white border-none mt-6"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-5 py-10">

            <h1 className="text-3xl font-bold text-white mb-8">
                Shopping Cart
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">

                    {cartItems.map((item) => (
                        <div key={item._id}
                            className="bg-zinc-900 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row gap-5"
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full sm:w-32 h-32 object-contain rounded-lg bg-zinc-800"
                            />
                            <div className="flex-1">
                                <h2 className="text-lg font-semibold text-white">
                                    {item.name}
                                </h2>
                                <p className="text-zinc-400 text-sm mt-1">
                                    {item.category}
                                </p>
                                <p className="text-orange-500 font-bold mt-2">
                                    ₹{item.price}
                                </p>
                                <div className="flex items-center gap-3 mt-4">
                                    <button
                                        onClick={() => dispatch(decreaseQty(item._id))}
                                        className="btn btn-sm btn-outline border-zinc-600 text-white"
                                    >
                                        -
                                    </button>
                                    <span className="text-white">
                                        {item.qty}
                                    </span>
                                    <button
                                        onClick={() => dispatch(increaseQty(item._id))}
                                        className="btn btn-sm btn-outline border-zinc-600 text-white"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="flex sm:flex-col justify-between items-center sm:items-end">

                                <p className="text-white font-semibold">
                                    ₹{(item.price * item.qty).toFixed(2)}
                                </p>

                                <button
                                    onClick={() => handleRemove(item._id)}
                                    className="text-red-400 hover:text-red-500 text-sm"
                                >
                                    Remove
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

                {/* Order Summary */}
                <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 h-fit">

                    <h2 className="text-xl font-bold text-white mb-6">
                        Order Summary
                    </h2>

                    <div className="flex justify-between text-zinc-400 mb-4">
                        <span>Items ({cartItems.reduce((total, item) => total + item.qty, 0)})</span>
                        <span>₹{totalPrice.toFixed(2)}</span>
                    </div>

                    <div className="border-t border-white/10 pt-4 flex justify-between">
                        <span className="text-white font-semibold">
                            Total
                        </span>

                        <span className="text-orange-500 font-bold text-xl">
                            ₹{totalPrice.toFixed(2)}
                        </span>
                    </div>

                    <button
                        onClick={() => navigate("/checkout")}
                        className="btn bg-orange-500 hover:bg-orange-600 text-white border-none w-full mt-6"
                    >
                        Proceed to Checkout
                    </button>

                    <Link
                        to="/shop"
                        className="block text-center text-zinc-400 hover:text-orange-500 mt-4 text-sm"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>
        </div>
    );
};

export default Cart;
