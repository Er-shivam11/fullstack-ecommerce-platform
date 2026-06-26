import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const Header = ({ isAuthenticated, setIsAuthenticated, userType, setUserName }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");

  // Auth check (UNCHANGED LOGIC)
  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      setIsAuthenticated(false);
      setUserName("");
    }
  }, []);

  // Logout (LOGIC SAME)
 const handleLogout = async () => {
  const refreshToken = localStorage.getItem("refresh_token");

  try {
    await axios.post(
      "http://127.0.0.1:8000/api/users/logout/",
      { refresh: refreshToken },
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.log("Logout failed (safe to ignore)");
  }

  // ✅ show feedback FIRST
  alert("You have been logged out successfully");

  // ✅ then clear auth
  localStorage.clear();
  setIsAuthenticated(false);
  setUserName("");

  // ✅ then redirect
  navigate("/login");
};

  // Profile routing based on role (SAME LOGIC)
  const goToProfile = () => {
    if (userType === 1) navigate("/admin-dashboard");
    else if (userType === 2) navigate("/seller-dashboard");
    else navigate("/customer-dashboard");
  };

  return (
    <header className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* LOGO */}
       <Link
  to="/"
  className="text-xl font-bold text-gray-800 no-underline"
>
  E-Commerce
</Link>


        {/* SEARCH BAR */}
        <div className="flex-1 hidden md:flex">
          <input
            type="text"
            placeholder="Search products, brands, categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">

          {/* CART */}
          <Link to="/cart">
            <img
              src="/cart.png"
              alt="Cart"
              className="w-7 h-7 cursor-pointer"
            />
          </Link>

          {/* PROFILE */}
          {isAuthenticated && (
            <button
              onClick={goToProfile}
              className="text-sm font-medium text-gray-700 hover:text-black"
            >
              Profile
            </button>
          )}

          {/* AUTH BUTTON */}
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="px-4 py-1 border rounded-full text-sm hover:bg-black hover:text-white transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 border rounded-full text-sm hover:bg-black hover:text-white transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="px-4 pb-3 md:hidden">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full px-4 py-2 border rounded-full focus:outline-none"
        />
      </div>
    </header>
  );
};

export default Header;
