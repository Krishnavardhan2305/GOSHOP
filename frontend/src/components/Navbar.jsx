
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { AuthContext } from "../context/AuthContext";
import { useSelector } from 'react-redux'
import toast from "react-hot-toast";
import axios from "axios";
import { USER_API } from "../utils/constant";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        `${USER_API}/logout`,
        {},
        { withCredentials: true }
      );
      console.log("Logout response:", res.data);
      toast.success("Logged out successfully!");
      navigate("/");

    } catch (error) {
      console.log("Logout error:", error);
      console.log("Response:", error.response?.data);
      console.log("Status:", error.response?.status);

      toast.error("Unable to logout. Please try again.");
    }
  };
  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 lg:px-12">

      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="GoShop"
            className="h-10 w-auto object-contain"
          />
          <span className="text-2xl font-bold text-primary">
            GoShop
          </span>
        </Link>
      </div>

      <div className="navbar-end hidden md:flex">
        <ul className="menu menu-horizontal items-center gap-2 px-1">
          <li>
            <Link to="/shop" className="text-base font-medium">
              Shop
            </Link>
          </li>

          <li>
            <Link to="/cart" className="text-base font-medium">
              Cart({cartItems.length})
            </Link>
          </li>
          {user ? (
            <>
              <li><Link>Hi {user.name}</Link></li>
              <li>
                <Link to="/orders">My Orders</Link>
              </li>
              {user.role === 'admin' && <li><Link to='/admin'>Admin</Link></li>}
              <li><button onClick={handleLogout}>Logout</button></li>
            </>
          ) : (
            <li><Link to='/login'>Login</Link></li>
          )}


        </ul>
      </div>
      {/* Mobile */}
      <div className="navbar-end md:hidden">
        <div className="dropdown dropdown-end">
          <button
            tabIndex={0}
            className="btn btn-ghost btn-circle"
            aria-label="Open navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <ul
            tabIndex={0}
            className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-48 p-3 shadow-lg"
          >
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default Navbar;
