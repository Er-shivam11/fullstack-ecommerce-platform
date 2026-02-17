import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/products/products/${id}/`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const addToCart = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/products/cart/add",
        { product: product.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/cart");
    } catch {
      alert("Error adding to cart");
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-black" />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Image Section */}
          <div className="flex justify-center">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <img
                src={product.image}
                alt={product.name}
                className="h-[380px] w-[380px] object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="mt-3 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-bold text-gray-900">
                ₹{product.price}
              </span>
              <span className="text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full">
                In Stock
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={addToCart}
                className="flex-1 rounded-lg bg-black px-6 py-3 text-white font-medium hover:bg-gray-800 transition"
              >
                Add to Cart
              </button>

              <button
                className="flex-1 rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100 transition"
              >
                Add to Wishlist
              </button>
            </div>

            {/* Extra Info */}
            <div className="mt-8 border-t pt-6 text-sm text-gray-500 space-y-2">
              <p>🚚 Free delivery within 3–5 days</p>
              <p>🔒 Secure payments</p>
              <p>↩️ Easy 7-day returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
