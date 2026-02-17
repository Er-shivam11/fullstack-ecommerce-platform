import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = ({ setIsAuthenticated, setUserName, setUserType }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/users/login/",
        { username, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        const { access, refresh, user } = response.data;

        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);
        localStorage.setItem("user_name", user.username);
        localStorage.setItem("user_type", user.user_type);

        setIsAuthenticated(true);
        setUserName(user.username);
        setUserType(user.user_type);

        if (user.is_superuser || user.user_type === 1) {
          navigate("/admin-dashboard");
        } else if (user.user_type === 2) {
          checkShopExists();
        } else if (user.user_type === 3) {
          navigate("/");
        } else {
          setError("Invalid user type.");
        }
      }
    } catch {
      setError("Invalid credentials or an issue occurred.");
    } finally {
      setLoading(false);
    }
  };

  const checkShopExists = async () => {
    try {
      await axios.get(
        "http://127.0.0.1:8000/api/users/seller/shopsetup/",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      navigate("/seller-dashboard");
    } catch {
      navigate("/shop-setup");
    }
  };

  return (
    <div className="font-sans">
      <div className="relative min-h-screen flex flex-col justify-center items-center bg-gray-100">
        <div className="relative sm:max-w-sm w-full">
          
          {/* Background cards */}
          <div className="absolute inset-0 bg-blue-400 shadow-lg rounded-3xl transform -rotate-6"></div>
          <div className="absolute inset-0 bg-red-400 shadow-lg rounded-3xl transform rotate-6"></div>

          {/* Main card */}
          <div className="relative w-full rounded-3xl px-6 py-8 bg-gray-100 shadow-md">
            <h2 className="text-center text-gray-700 font-semibold text-lg">
              Login
            </h2>

            {error && (
              <div className="mt-4 text-sm text-red-600 text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-8 space-y-6">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="block w-full h-11 rounded-xl bg-gray-100 shadow-lg border-none hover:bg-blue-100 focus:bg-blue-100 focus:ring-0"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full h-11 rounded-xl bg-gray-100 shadow-lg border-none hover:bg-blue-100 focus:bg-blue-100 focus:ring-0"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 w-full py-3 rounded-xl text-white shadow-xl transition duration-500 ease-in-out transform hover:-translate-x hover:scale-105 disabled:opacity-70"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
