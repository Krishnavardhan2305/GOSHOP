
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { PRODUCT_API } from "../utils/constant";

const AdminProducts = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(PRODUCT_API);

      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (error) {
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(`${PRODUCT_API}/${id}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setProducts((prev) =>
          prev.filter((product) => product._id !== id)
        );

        toast.success("Product deleted successfully!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete product"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-orange-500">
            Manage Products
          </h2>

          <button
            onClick={() => navigate("/admin/add-product")}
            className="btn bg-orange-500 hover:bg-orange-600 text-white border-none"
          >
            + Add Product
          </button>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-400 py-12">
            No products found.
          </p>
        ) : (
          <div className="overflow-x-auto bg-zinc-950 rounded-xl border border-zinc-800">
            <table className="table text-white">
              <thead>
                <tr className="text-orange-500">
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </td>

                    <td className="font-medium">{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>{product.stock}</td>

                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            navigate(`/admin/edit-product/${product._id}`)
                          }
                          className="btn btn-sm btn-info"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="btn btn-sm btn-error"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminProducts;
