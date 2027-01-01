
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { PRODUCT_API } from "../utils/constant";

const AddProduct = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
    });
    const [image, setImage] = useState(null);
    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) {
            toast.error("Please select a product image");
            return;
        }
        try 
        {
            setLoading(true);
            const formData = new FormData();
            formData.append("name", product.name);
            formData.append("description", product.description);
            formData.append("price", product.price);
            formData.append("category", product.category);
            formData.append("stock", product.stock);
            formData.append("file", image);

            const res = await axios.post(`${PRODUCT_API}/create`, formData,
                {
                    withCredentials: true,
                }
            );
            if (res.data.success) 
            {
                toast.success("Product added successfully!");
                navigate("/admin/products");
            }
        } 
        catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add product"
            );
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white px-4 py-8">
            <div className="max-w-2xl mx-auto bg-zinc-950 border border-zinc-800 rounded-xl p-6">

                <h2 className="text-2xl font-bold text-orange-500 mb-6">
                    Add New Product
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={product.name}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full bg-zinc-900"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Description</label>
                        <textarea
                            name="description"
                            value={product.description}
                            onChange={handleChange}
                            required
                            className="textarea textarea-bordered w-full bg-zinc-900"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label className="block mb-2">Price</label>
                            <input
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                                min="0"
                                required
                                className="input input-bordered w-full bg-zinc-900"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Stock</label>
                            <input
                                type="number"
                                name="stock"
                                value={product.stock}
                                onChange={handleChange}
                                min="0"
                                required
                                className="input input-bordered w-full bg-zinc-900"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="block mb-2">Category</label>
                        <input
                            type="text"
                            name="category"
                            value={product.category}
                            onChange={handleChange}
                            required
                            className="input input-bordered w-full bg-zinc-900"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Product Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            required
                            className="file-input file-input-bordered w-full bg-zinc-900"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn bg-orange-500 hover:bg-orange-600 text-white w-full border-none"
                    >
                        {loading ? "Adding Product..." : "Add Product"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddProduct;
