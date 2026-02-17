import React, { useState } from "react";
import { Container, Row, Col, Card, ListGroup, Button, Spinner } from "react-bootstrap";
import {
  FaBoxOpen, FaStore, FaBoxes, FaChartBar,
  FaPercentage, FaWarehouse, FaExclamationCircle,
  FaBullhorn, FaShoppingCart, FaChartLine, FaDollarSign,
  FaUpload, FaCommentDots, FaCog, FaHeadset
} from "react-icons/fa";
import { motion } from "framer-motion";
import SellerProductList from "./SellerProductList";
import BulkProductUpload from "./BulkProductUpload";
import ShopOverview from "./ShopOverViews";
import "./SellerDashboard.css";

const menuItems = [
  { name: "Shop Overview", icon: <FaStore />, content: "Total Products: 120\nPending Orders: 8\nRevenue: ₹50,000" },
  { name: "Add New Product", icon: <FaBoxOpen />, content: "Upload and manage your products easily." },
  { name: "Product List", icon: <FaBoxes />, content: "View and manage your listed products." },
  { name: "Bulk Upload", icon: <FaUpload />, content: "Upload products in bulk using CSV." },
  { name: "Manage Orders", icon: <FaShoppingCart />, content: "Track and process orders smoothly." },
  { name: "Sales & Revenue", icon: <FaChartLine />, content: "Analyze sales performance with graphs." },
  { name: "Withdraw Earnings", icon: <FaDollarSign />, content: "Wallet Balance: ₹20,000" },
  { name: "Customer Reviews", icon: <FaCommentDots />, content: "Check feedback from buyers." },
  { name: "Shop Settings", icon: <FaCog />, content: "Update shop details & preferences." },
  { name: "Performance Insights", icon: <FaChartBar />, content: "View sales trends & analytics." },
  { name: "Promotions & Discounts", icon: <FaPercentage />, content: "Create special offers & flash sales." },
  { name: "Inventory Management", icon: <FaWarehouse />, content: "Manage stock levels & alerts." },
  { name: "Order Returns & Disputes", icon: <FaExclamationCircle />, content: "Handle refunds & order disputes." },
  { name: "Marketing & SEO Tools", icon: <FaBullhorn />, content: "Optimize product visibility & ads." },
  { name: "Help & Support", icon: <FaHeadset />, content: "Need help? Contact support anytime." }
];

const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState(menuItems.length > 0 ? menuItems[0] : null);

  return (
    <Container fluid className="p-0 m-0">
      <Row className="g-0">
        {/* Sidebar */}
        <Col xs={12} md={3} className="sidebar bg-light p-3 border-end">
          <h4 className="mb-4 text-center">Seller Dashboard</h4>
          <ListGroup variant="flush">
            {menuItems.map((item, index) => (
              <ListGroup.Item
                key={index}
                action
                className={`d-flex align-items-center gap-2 sidebar-item ${activeTab?.name === item.name ? "active-item" : ""}`}
                onClick={() => setActiveTab(item)}
                style={{ cursor: "pointer" }}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-text">{item.name}</span>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        {/* Main Content */}
        <Col xs={12} md={9} className="content-area p-4">
          <motion.div
            key={activeTab?.name}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab?.name === "Shop Overview" ? (
              <Card className="dashboard-card">
                <Card.Body>
                  <ShopOverview />
                </Card.Body>
              </Card>
            ) : activeTab?.name === "Product List" ? (
              <Card className="dashboard-card">
                <Card.Body>
                  <SellerProductList />
                </Card.Body>
              </Card>
            ) : activeTab?.name === "Bulk Upload" ? (
              <Card className="dashboard-card">
                <Card.Body>
                  <BulkProductUpload />
                </Card.Body>
              </Card>
            ) : activeTab?.name === "New Feature" ? (
              <Card className="dashboard-card">
                <Card.Body>
                  <h5>This functionality is under development.</h5>
                  <Spinner animation="border" variant="primary" />
                </Card.Body>
              </Card>
            ) : (
              <Card className="dashboard-card">
                <Card.Body>
                  <h2 className="content-title">{activeTab.name}</h2>
                  <p className="content-text">{activeTab.content}</p>
                  <Button variant="primary">Go to {activeTab.name}</Button>
                </Card.Body>
              </Card>
            )}
          </motion.div>
        </Col>
      </Row>
    </Container>
  );
};

export default SellerDashboard;
