import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaShoppingCart, FaHistory, FaHeart, FaUser, FaCog,
  FaGift, FaUserFriends, FaStar, FaUndo, FaCreditCard, FaHeadset
} from "react-icons/fa";
import Profile from "../admin/Profile"; // Adjust path

const customerMenu = [
  { name: "My Orders", icon: <FaShoppingCart />, content: "Track and manage your orders." },
  { name: "Order History", icon: <FaHistory />, content: "View past purchases and invoices." },
  { name: "Wishlist", icon: <FaHeart />, content: "Your saved favorite products." },
  { name: "Profile Settings", icon: <FaUser />, content: "Edit your personal details and address." },
  { name: "Account Settings", icon: <FaCog />, content: "Manage your account preferences." },
  { name: "Loyalty & Rewards", icon: <FaGift />, content: "Earn points & redeem rewards." },
  { name: "Referral Program", icon: <FaUserFriends />, content: "Invite friends & get discounts." },
  { name: "Track Returns & Refunds", icon: <FaUndo />, content: "Monitor refund status." },
  { name: "Product Recommendations", icon: <FaStar />, content: "Personalized product suggestions." },
  { name: "Saved Payment Methods", icon: <FaCreditCard />, content: "Manage your stored cards securely." },
  { name: "Support & Help", icon: <FaHeadset />, content: "Need assistance? Contact support." }
];

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState(customerMenu[0]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 bg-white shadow-lg p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-indigo-800 text-center mb-6">Customer Dashboard</h2>
        <div className="flex-1 space-y-2">
          {customerMenu.map((item) => (
            <div
              key={item.name}
              onClick={() => setActiveTab(item)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300
                ${activeTab.name === item.name 
                  ? "bg-indigo-600 text-white shadow-md" 
                  : "hover:bg-indigo-100 text-gray-800"}`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.name}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            {activeTab.name === "Profile Settings" ? (
              <Profile />
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{activeTab.name}</h2>
                <p className="text-gray-700 mb-6">{activeTab.content}</p>
                <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition">
                  Go to {activeTab.name}
                </button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CustomerDashboard;
