
import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-4">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />

      <div className="mt-3">
        <h3 className="text-lg font-semibold">
          {product.name}
        </h3>

        <p className="text-gray-700 mt-1">
          ₹{Number(product.price).toFixed(2)}
        </p>

        <Link
          to={`/products/${product._id}`}
          className="inline-block mt-3 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
        >
          View Product
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
