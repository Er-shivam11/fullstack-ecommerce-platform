import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUsers,
  FaUserCheck,
  FaClipboardList,
  FaBoxOpen,
  FaLayerGroup,
  FaChartLine,
  FaCog,
  FaHeadset
} from "react-icons/fa";

const menuItems = [
  { name: "Dashboard Overview", icon: FaChartLine },
  { name: "User Management", icon: FaUsers },
  { name: "Seller Approvals", icon: FaUserCheck },
  { name: "Manage Orders", icon: FaClipboardList },
  { name: "Manage Products", icon: FaBoxOpen },
  { name: "Category Management", icon: FaLayerGroup },
  { name: "Settings", icon: FaCog },
  { name: "Help & Support", icon: FaHeadset }
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState(menuItems[0]);

  const renderContent = () => {
    switch (activeTab.name) {
      case "Dashboard Overview":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">Admin Overview</h2>
            <p>Platform insights and analytics will appear here.</p>
          </div>
        );

      case "User Management":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">User Management</h2>
            <p>View, activate, deactivate or delete users.</p>
          </div>
        );

      case "Seller Approvals":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">Seller Approvals</h2>
            <p>Approve or reject new seller registrations.</p>
          </div>
        );

      case "Manage Orders":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">Manage Orders</h2>
            <p>Track and manage customer orders.</p>
          </div>
        );

      case "Manage Products":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">Manage Products</h2>
            <p>Admin can monitor all platform products.</p>
          </div>
        );

      case "Category Management":
        return (
          <div className="text-gray-600">
            <h2 className="text-xl font-semibold mb-2">Category Management</h2>
            <p>Create and manage product categories.</p>
          </div>
        );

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
          <h2 className="text-lg font-bold text-indigo-700">
            Admin Dashboard
          </h2>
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

export default AdminDashboard;
