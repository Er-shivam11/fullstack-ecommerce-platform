import React, { useEffect, useState } from "react";
import { Card, Container, Row, Col, Table, Spinner, Alert } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ShopOverViews = () => {
  const [shopData, setShopData] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [orderedProducts, setOrderedProducts] = useState([]);
  const [orderStatus, setOrderStatus] = useState({ pending: 0, processing: 0, delivered: 0, cancelled: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      alert("Please log in to view the shop overview.");
      navigate("/login");
      return;
    }

    const fetchData = async () => {
        try {
          const config = { headers: { Authorization: `Bearer ${accessToken}` } };
      
          // Fetch shop and profile
          const shopRes = await axios.get("http://127.0.0.1:8000/api/users/seller/shopsetup/", config);
          const profileRes = await axios.get("http://127.0.0.1:8000/api/users/profile/", config);
          setShopData(shopRes.data);
          setProfileData(profileRes.data);
      
          // ✅ Fetch orders specifically for the seller
          const ordersRes = await axios.get("http://127.0.0.1:8000/api/orders/seller/", config);
      
          // Extract products & count status
          let filteredProducts = [];
          let statusCounts = { pending: 0, processing: 0, delivered: 0, cancelled: 0 };
      
          ordersRes.data.forEach(order => {
            order.order_details.forEach(product => filteredProducts.push(product));
      
            // Count order status
            switch (order.status) {
              case "P":
                statusCounts.pending += 1;
                break;
              case "PR":
                statusCounts.processing += 1;
                break;
              case "D":
                statusCounts.delivered += 1;
                break;
              case "C":
                statusCounts.cancelled += 1;
                break;
              default:
                break;
            }
          });
      
          setOrderedProducts(filteredProducts);
          setOrderStatus(statusCounts);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      

    fetchData();
  }, [navigate]);

  if (loading) return <Spinner animation="border" className="d-block mx-auto mt-5" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <Container fluid className="mt-4">
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        Shop Overview
      </motion.h2>
      <Row>
        <Col md={4}>
          <Card className="mb-3 shadow">
            <Card.Body>
              <h5>{shopData.store_name}</h5>
              <p>Seller: {profileData.username}</p>
              {shopData.store_logo ? (
                <img 
                  src={`http://127.0.0.1:8000${shopData.store_logo}`} 
                  alt="Shop Logo" 
                  className="img-fluid rounded mb-2"
                />
              ) : (
                <p>No Logo Available</p>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="mb-3 shadow">
            <Card.Body>
              <h5>Sales & Revenue</h5>
              <Row>
                <Col><p>Today: $0</p></Col>
                <Col><p>This Month: $0</p></Col>
                <Col><p>Lifetime: $0</p></Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="mb-3 shadow">
        <Card.Body>
          <h5>Order Statistics</h5>
          <Row>
            <Col><p>Pending: {orderStatus.pending}</p></Col>
            <Col><p>Processing: {orderStatus.processing}</p></Col>
            <Col><p>Delivered: {orderStatus.delivered}</p></Col>
            <Col><p>Cancelled: {orderStatus.cancelled}</p></Col>
          </Row>
        </Card.Body>
      </Card>

      <Card className="mb-3 shadow">
        <Card.Body>
          <h5>Ordered Products</h5>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {orderedProducts.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ShopOverViews;
