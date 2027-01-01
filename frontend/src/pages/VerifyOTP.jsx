
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { USER_API } from "../utils/constant";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please register first!");
      navigate("/register");
      return;
    }

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(`${USER_API}/verify-otp`, {
        email,
        otp,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Email verified successfully!");
        navigate("/login");
      } else {
        toast.error(res.data.message || "OTP verification failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-xl p-6 md:p-8">

        <h2 className="text-3xl font-bold text-white text-center">
          Verify Your Email
        </h2>

        <p className="text-zinc-400 text-center mt-3 mb-2">
          We've sent a verification code to
        </p>

        <p className="text-orange-500 text-center font-medium mb-8 break-all">
          {email}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-zinc-300 mb-2">
              Enter 6-digit OTP
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter OTP"
              required
              className="input input-bordered w-full bg-zinc-800 border-zinc-700 text-white text-center tracking-[0.5em] text-xl"
            />
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="btn bg-orange-500 hover:bg-orange-600 text-white border-none w-full"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p className="text-zinc-400 text-center mt-6">
          Already verified?{" "}
          <Link to="/login"
            className="text-orange-500 hover:text-orange-400 font-medium"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default VerifyOTP;
