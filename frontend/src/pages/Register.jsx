
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API } from "../utils/constant";
import toast from "react-hot-toast";
const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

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
            const res = await axios.post(`${USER_API}/register`,formData);
            if (res.data.success) {
                toast.success(res.data.message || "Account created successfully!");
                navigate("/verify-otp", {
                    state: { email: formData.email },
                });
            } else {
                toast.error(res.data.message || "Registration failed");
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[75vh] flex items-center justify-center px-5 py-10">
            <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-xl p-6 md:p-8">

                <h2 className="text-3xl font-bold text-white text-center">
                    Create Account
                </h2>

                <p className="text-zinc-400 text-center mt-2 mb-8">
                    Join GoShop and start shopping!
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-zinc-300 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                        />
                    </div>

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
                            placeholder="Create a password"
                            required
                            minLength={6}
                            className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white"
                        />
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn bg-orange-500 hover:bg-orange-600 text-white border-none w-full"
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p className="text-zinc-400 text-center mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-orange-500 hover:text-orange-400 font-medium"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Register;
