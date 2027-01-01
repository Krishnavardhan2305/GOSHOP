import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { PRODUCT_API } from "../utils/constant";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(PRODUCT_API);
        const data = res.data.products;
        setProducts(data.slice(0, 5));

      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div className="bg-base-100">
      {/* our hero section */}
      <section className="bg-base-200">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="badge badge-primary badge-outline py-4 px-4">
              Welcome to GoShop
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Everything You Love at,
              <span className="text-primary"> One Place.</span>
            </h1>

            <p className="text-base-content/70 text-lg leading-relaxed max-w-lg">
              Discover amazing products, explore the latest trends
              and enjoy a seamless shopping experience with GoShop.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/shop" className="btn btn-primary btn-lg">
                Start Shopping
                <span>→</span>
              </Link>

              <Link to="/shop" className="btn btn-outline btn-lg">
                Explore Products
              </Link>
            </div>

            <div className="flex gap-8 pt-6">
              <div>
                <h3 className="text-2xl font-bold">1000+</h3>
                <p className="text-sm text-base-content/60">Products</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">500+</h3>
                <p className="text-sm text-base-content/60">Happy Customers</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">24/7</h3>
                <p className="text-sm text-base-content/60">Support</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                alt="GoShop shopping collection"
                className="w-full h-[350px] md:h-[480px] object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-base-100 shadow-xl rounded-2xl p-5">
              <p className="text-sm text-base-content/60">
                Your shopping destination
              </p>
              <h3 className="font-bold text-xl text-primary">
                Shop. Smile. Repeat.
              </h3>
            </div>
          </div>

        </div>
      </section>
    {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              Featured Products
            </h2>
            <p className="text-gray-500 mt-2">
              Check out our latest collection
            </p>
          </div>

          <Link to="/shop" className="text-primary font-semibold">
            View All →
          </Link>
        </div>

        {loading ? 
        (
          <p className="text-center py-10">Loading products...</p>
        ) : 
        products.length === 0 ? (
          <p className="text-center py-10">No products available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </section>
    </div>
  );
};

export default Home;
