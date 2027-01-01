
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { PRODUCT_API } from "../utils/constant";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [image, setImage] = useState(null);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`${PRODUCT_API}/${id}`);

      if (res.data.success) {
        const data = res.data.product;

        setProduct({
          name: data.name,
          description: data.description,
          price: data.price,
          category: data.category,
          stock: data.stock,
        });
      }
    } catch (error) {
      toast.error("Failed to fetch product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("stock", product.stock);

      if (image) {
        formData.append("file", image);
      }

      const res = await axios.put(
        `${PRODUCT_API}/${id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success("Product updated successfully!");
        navigate("/admin/products");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update product"
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-2xl mx-auto bg-zinc-950 border border-zinc-800 rounded-xl p-6">

        <h2 className="text-2xl font-bold text-orange-500 mb-6">
          Edit Product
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
            <label className="block mb-2">Product Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="file-input file-input-bordered w-full bg-zinc-900"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={updating}
              className="btn bg-orange-500 hover:bg-orange-600 text-white border-none flex-1"
            >
              {updating ? "Updating..." : "Update Product"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              className="btn bg-zinc-700 hover:bg-zinc-600 text-white border-none"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditProduct;
