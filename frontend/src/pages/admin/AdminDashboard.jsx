import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, ListGroup, Image, Spinner, Table, Button, Badge } from "react-bootstrap";
import {
  FaUsers, FaClipboardList, FaChartLine, FaBoxOpen,
  FaMoneyBill, FaUserShield, FaLayerGroup, FaClipboardCheck,
  FaShieldAlt, FaFileAlt, FaCog, FaHeadset
} from "react-icons/fa";
import axios from "axios";

const adminMenu = [
  { name: "User Management", icon: <FaUsers /> },
  { name: "Orders Overview", icon: <FaClipboardList />, content: "Track all customer and seller orders." },
  { name: "Sales Analytics", icon: <FaChartLine />, content: "Monitor sales trends and performance." },
  { name: "Manage Products", icon: <FaBoxOpen />, content: "Approve or reject listed products." },
  { name: "Earnings & Transactions", icon: <FaMoneyBill />, content: "Track platform revenue and payments." },
  { name: "Role & Permission Management", icon: <FaUserShield />, content: "Set staff & seller access levels." },
  { name: "Category & Subcategory Management", icon: <FaLayerGroup />, content: "Approve & organize product categories." },
  { name: "Seller Approvals & Verifications", icon: <FaClipboardCheck />, content: "Verify new seller accounts." },
  { name: "Fraud Detection & Security", icon: <FaShieldAlt />, content: "Monitor & prevent fraud transactions." },
  { name: "CMS Management", icon: <FaFileAlt />, content: "Manage homepage content & banners." },
  { name: "Settings", icon: <FaCog />, content: "Modify platform configurations and policies." },
  { name: "Support Requests", icon: <FaHeadset />, content: "Handle customer and seller queries." }
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState(adminMenu[0]);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    if (activeTab.name === "User Management") {
      fetchUsers();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const token = localStorage.getItem("access_token");
      const res = await axios.get("http://127.0.0.1:8000/api/users/admin/users/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const toggleUserStatus = async (userId, newStatus) => {
    try {
      const token = localStorage.getItem("access_token");
      await axios.patch(`http://127.0.0.1:8000/api/users/${userId}/`, {
        is_active: newStatus,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error("Failed to toggle user status", err);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const token = localStorage.getItem("access_token");
      await axios.delete(`http://127.0.0.1:8000/api/users/${userId}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error("Failed to delete user", err);
    }
  };

  const handleEdit = (userId) => {
    console.log("Edit user with ID:", userId);
  };

  return (
    <div className="d-flex">
      <div className="bg-dark text-white p-3 shadow-sm" style={{ width: "250px", height: "calc(100vh - 56px)", position: "fixed", top: "56px", left: 0, overflowY: "auto" }}>
        <h5 className="mb-3 text-center">Admin Dashboard</h5>
        <ListGroup variant="flush">
          {adminMenu.map((item, index) => (
            <ListGroup.Item
              key={index}
              action
              className={`d-flex align-items-center p-2 border-0 rounded mb-1 ${activeTab.name === item.name ? "bg-secondary text-white" : "bg-dark text-white"}`}
              onClick={() => setActiveTab(item)}
              style={{ cursor: "pointer", fontSize: "14px" }}
            >
              <span className="me-2">{item.icon}</span>
              <span>{item.name}</span>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </div>

      <div className="p-4" style={{ marginLeft: "250px", paddingTop: "60px", width: "100%" }}>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <h5 className="fw-bold mb-3">{activeTab.name}</h5>

            {activeTab.name === "User Management" ? (
              loadingUsers ? (
                <div className="text-center"><Spinner animation="border" size="sm" /></div>
              ) : (
                <div className="table-responsive">
                  <Table striped bordered hover size="sm">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Image</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>User Type</th>
                        <th>Address</th>
                        <th>Joined</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => {
                        const isActive = user.is_active;
                        return (
                          <tr key={user.id}>
                            <td>{index + 1}</td>
                            <td>
                              {user.profile_image ? (
                                <Image src={user.profile_image} roundedCircle width={40} height={40} />
                              ) : (
                                <div className="bg-secondary text-white rounded-circle d-flex justify-content-center align-items-center" style={{ width: 40, height: 40 }}>
                                  {user.username[0]?.toUpperCase()}
                                </div>
                              )}
                            </td>
                            <td>{user.username}</td>
                            <td>{user.email || <span className="text-muted">No Email</span>}</td>
                            <td>{user.mobile_number || <span className="text-muted">No Mobile</span>}</td>
                            <td>{user.user_type || <span className="text-muted">N/A</span>}</td>
                            <td style={{ maxWidth: "200px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.address || <span className="text-muted">No Address</span>}</td>
                            <td>{new Date(user.created_at).toLocaleDateString()}</td>
                            <td>
                              <Badge bg={isActive ? "success" : "danger"}>{isActive ? "Active" : "Inactive"}</Badge>
                            </td>
                            <td>
                              <Button variant={isActive ? "warning" : "success"} size="sm" className="me-2" onClick={() => toggleUserStatus(user.id, !isActive)}>
                                {isActive ? "Deactivate" : "Activate"}
                              </Button>
                              <Button variant="primary" size="sm" className="me-2" onClick={() => handleEdit(user.id)}>
                                Update
                              </Button>
                              <Button variant="danger" size="sm" onClick={() => handleDelete(user.id)}>
                                Delete
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </div>
              )
            ) : (
              <p className="text-muted">{activeTab.content}</p>
            )}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
