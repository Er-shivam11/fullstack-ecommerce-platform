import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaUserFriends,
  FaStar,
  FaCreditCard,
  FaHeadset,
} from "react-icons/fa";

import Profile from "../admin/Profile";
import OrderList from "../order/OrderList";

const customerMenu = [
  { name: "My Orders", icon: <FaShoppingCart /> },
  { name: "Wishlist", icon: <FaHeart /> },
  { name: "Profile Settings", icon: <FaUser /> },
  { name: "Referral Program", icon: <FaUserFriends /> },
  { name: "Product Recommendations", icon: <FaStar /> },
  { name: "Saved Payment Methods", icon: <FaCreditCard /> },
  { name: "Support & Help", icon: <FaHeadset /> },
];

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState("My Orders");

  const renderContent = () => {
    switch (activeTab) {
      case "My Orders":
        return <OrderList />;

      case "Profile Settings":
        return <Profile />;

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {activeTab}
            </h2>
            <p className="text-gray-600 mb-4">
              This feature is coming soon.
            </p>
            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium">
              Under Development
            </span>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-1/4 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-indigo-700 text-center mb-6">
          Customer Dashboard
        </h2>

        <nav className="space-y-2">
          {customerMenu.map((item) => (
            <div
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all
                ${
                  activeTab === item.name
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-700 hover:bg-indigo-50"
                }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-xl shadow p-6 min-h-[400px]"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default CustomerDashboard;