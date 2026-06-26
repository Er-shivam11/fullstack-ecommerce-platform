import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBoxOpen, FaStore, FaBoxes, FaChartBar,
  FaPercentage, FaWarehouse, FaExclamationCircle,
  FaBullhorn, FaShoppingCart, FaChartLine, FaDollarSign,
  FaUpload, FaCommentDots, FaCog, FaHeadset
} from "react-icons/fa";

import SellerProductList from "./SellerProductList";
import BulkProductUpload from "./BulkProductUpload";
import ShopOverview from "./ShopOverViews";

const menuItems = [
  { name: "Shop Overview", icon: FaStore },
  { name: "Add New Product", icon: FaBoxOpen },
  { name: "Product List", icon: FaBoxes },
  { name: "Bulk Upload", icon: FaUpload },
  { name: "Manage Orders", icon: FaShoppingCart },
  { name: "Withdraw Earnings", icon: FaDollarSign },
  { name: "Shop Settings", icon: FaCog },
  { name: "Help & Support", icon: FaHeadset }
];

const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState(menuItems[0]);

  const renderContent = () => {
    switch (activeTab.name) {
      case "Shop Overview":
        return <ShopOverview />;
      case "Product List":
        return <SellerProductList />;
      case "Bulk Upload":
        return <BulkProductUpload />;
      default:
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">{activeTab.name}</h2>
            <p>This section will be available soon.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm hidden md:flex flex-col">
        <div className="p-6 text-center border-b">
          <h2 className="text-lg font-bold text-indigo-700">Seller Dashboard</h2>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                  ${
                    activeTab.name === item.name
                      ? "bg-indigo-600 text-white shadow"
                      : "text-gray-700 hover:bg-indigo-50"
                  }`}
              >
                <Icon className="text-base" />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.name}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-xl shadow p-6 min-h-[75vh]"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default SellerDashboard;