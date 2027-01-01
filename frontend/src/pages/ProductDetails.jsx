import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { PRODUCT_API } from "../utils/constant";
import { addToCart } from "../redux/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate=useNavigate();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${PRODUCT_API}/${id}`);

        // Supports either { product: {...} } or a direct product response
        const data = res.data.product || res.data;
        setProduct(data);

      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to fetch product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please login to add products to cart!");
      navigate("/login");
      return;
    }
    if (product.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    dispatch(addToCart(product));
    toast.success("Product added to cart!");
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-orange-500"></span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center gap-4">
        <h2 className="text-2xl text-white font-semibold">
          Product not found
        </h2>
        <Link to="/shop" className="text-orange-500 hover:text-orange-400">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div className="bg-zinc-900 border border-white/5 rounded-xl p-5">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-[350px] object-contain rounded-lg"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="text-orange-500 font-medium mb-2">
            {product.category}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {product.name}
          </h1>

          <p className="text-zinc-400 mt-5 leading-7">
            {product.description}
          </p>

          <p className="text-3xl font-bold text-orange-500 mt-6">
            ₹{product.price}
          </p>

          <div className="flex items-center gap-2 mt-4">
            <span className="text-yellow-400">★</span>
            <span className="text-zinc-300">
              {product.rating || 0} ({product.numReviews || 0} reviews)
            </span>
          </div>

          <p className={`mt-4 text-sm ${product.stock > 0 ? "text-green-500" : "text-red-500"
            }`}>
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of Stock"}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="btn bg-orange-500 hover:bg-orange-600 text-white border-none mt-7 w-full md:w-64"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
