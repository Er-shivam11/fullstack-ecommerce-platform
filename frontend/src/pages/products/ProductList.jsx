import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserDetails();
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/products/products/");
      setProducts(res.data.results || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDetails = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    try {
      const res = await axios.get("http://127.0.0.1:8000/api/users/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
      console.error(err);
    }
  };

  const addToCart = async (e, product) => {
    e.stopPropagation();
    const token = localStorage.getItem("access_token");
    if (!token) return navigate("/login");

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/products/cart/add",
        { product: product.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/cart");
    } catch {
      alert("Failed to add product");
    }
  };

  const deleteProduct = async (e, id) => {
    e.stopPropagation();
    try {
      await axios.delete(`http://127.0.0.1:8000/api/products/${id}/`);
      setProducts(products.filter((p) => p.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  // Skeleton loader for modern feel
  const SkeletonCard = () => (
    <div className="animate-pulse flex flex-col gap-2 border border-gray-200 rounded-xl p-2">
      <div className="bg-gray-200 h-32 rounded-lg w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="h-8 bg-gray-200 rounded-full mt-2"></div>
    </div>
  );

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Products</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {loading
            ? Array(6)
                .fill(0)
                .map((_, i) => <SkeletonCard key={i} />)
            : error
            ? <p className="col-span-full text-center text-red-500">{error}</p>
            : products.length === 0
            ? <p className="col-span-full text-center text-gray-500">No products available</p>
            : products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="group cursor-pointer rounded-xl border border-gray-100 p-2 hover:shadow-lg transition duration-300 bg-white"
                >
                  <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                    <img
                      src={product.image_url || "https://via.placeholder.com/150"}
                      alt={product.name}
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <h3 className="mt-2 text-xs font-medium text-gray-800 truncate">{product.name}</h3>
                  <p className="text-[11px] text-gray-500 truncate">{product.category?.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">₹{product.price}</p>
                  </div>
                  <button
                    onClick={(e) => addToCart(e, product)}
                    className="w-full mt-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:from-indigo-500 hover:to-blue-500 transition-all duration-200 active:scale-95"
                  >
                    Add to Cart
                  </button>
                  {user?.usertype === "Seller" && user.id === product.created_by && (
                    <div className="mt-2 space-y-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/products/edit/${product.id}`); }}
                        className="w-full rounded-md bg-yellow-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-yellow-400 transition"
                      >
                        Update
                      </button>
                      <button
                        onClick={(e) => deleteProduct(e, product.id)}
                        className="w-full rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 transition"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
