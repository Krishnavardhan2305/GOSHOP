
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import { PRODUCT_API } from "../utils/constant";
import ProductCard from "../components/ProductCard";

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(PRODUCT_API);

                setProducts(res.data.products);
            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to fetch products"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-5 py-10">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white">
                    All Products
                </h1>
                <p className="text-zinc-400 mt-2">
                    Explore our collection and find what you love.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <span className="loading loading-spinner loading-lg text-orange-500"></span>
                </div>
            ) : products.length === 0 ? (
                <p className="text-center text-zinc-400 py-20">
                    No products available.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            )}

        </div>
    );
};

export default Shop;
