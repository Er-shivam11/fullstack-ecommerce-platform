import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import UserList from "./pages/admin/UserList";
import UserEdit from "./pages/admin/UserEdit";
import SellerProfile from "./pages/seller/SellerProfile";
import Header from "./components/Header";
import Footer from "./components/Footer"; // ✅ Footer
import ProductList from "./pages/products/ProductList";
import ProductDetail from "./pages/products/ProductDetail";
import Cart from "./pages/cart/Cart";
import CategoryList from "./pages/category/CategoryList";
import CategoryProducts from "./pages/category/CategoryProducts";
import SellerCategoryList from "./pages/seller/SellerCategoryList";
import ManageCategories from "./pages/seller/ManageCategories";
import BulkProductUpload from "./pages/seller/BulkProductUpload";
import { CartProvider } from "./context/CartContext";
import CheckoutForm from "./pages/cart/CheckoutForm";
import Profile from "./pages/admin/Profile";
import ShopSetup from "./pages/seller/ShopSetup";
import SellerDashboard from "./pages/seller/SellerDashboard";
import EditProduct from "./pages/seller/EditProduct";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CustomerDashboard from "./pages/user/CustomerDashboard";
import ShopOverViews from "./pages/seller/ShopOverViews";
import OrderList from "./pages/order/OrderList";
import OrderDetail from "./pages/order/OrderDetail";
const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const storedUserName = localStorage.getItem("user_name");
    const storedUserType = localStorage.getItem("user_type");
    setIsAuthenticated(!!token);
    setUserName(storedUserName || "");
    setUserType(storedUserType ? parseInt(storedUserType) : null);
  }, []);

  return (
    <CartProvider>
      <Router>
        {/* ✅ Flex column layout, full height */}
        <div className="flex flex-col min-h-screen">
          <Header
            isAuthenticated={isAuthenticated}
            setIsAuthenticated={setIsAuthenticated}
            userName={userName}
            setUserName={setUserName}
            userType={userType}
          />

          {/* ✅ Main content grows to fill space */}
          <main className="flex-1 pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/login"
                element={
                  <Login
                    setIsAuthenticated={setIsAuthenticated}
                    setUserName={setUserName}
                    setUserType={setUserType}
                  />
                }
              />
              <Route path="/products" element={<ProductList />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/bulk-upload" element={<BulkProductUpload />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/categories" element={<CategoryList />} />
              <Route path="/categories/:id" element={<CategoryProducts />} />
              <Route path="/seller/categories" element={<SellerCategoryList />} />
              <Route path="/seller/categories/manage" element={<ManageCategories />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<CheckoutForm />} />
              <Route path="/shop-setup" element={<ShopSetup />} />
              <Route path="/seller-dashboard" element={<SellerDashboard />} />
              <Route path="/seller/:userId" element={<SellerProfile />} />
              <Route path="/edit-product/:id" element={<EditProduct />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UserList />} />
              <Route path="/admin/users/:id" element={<UserEdit />} />
              <Route path="/customer-dashboard" element={<CustomerDashboard />} />
              <Route path="/ShopOverViews" element={<ShopOverViews />} />
              <Route path="/orders" element={<OrderList />} />
              <Route path="/orders/:id" element={<OrderDetail />} />

              {/* Seller */}
              <Route path="/seller/orders" element={<OrderList isSeller />} />
            </Routes>
          </main>

          {/* ✅ Footer sticks at bottom */}
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;