import { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Form, Image, ListGroup } from "react-bootstrap";
import { FaUserEdit, FaSave, FaTimes } from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile_number: "",
    address: "",
    gender: "",
    dob: "",
    profile_image: null,
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      console.warn("No access token found!");
      return;
    }

    try {
      const response = await axios.get("http://127.0.0.1:8000/api/users/profile/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setUser(response.data);
      setFormData(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        // Token expired or invalid, logout
        localStorage.clear();
        window.location.href = "/login";
      }
      console.error("Error fetching user:", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, profile_image: e.target.files[0] });
  };

  const handleSave = async () => {
    const accessToken = localStorage.getItem("access_token");
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        formDataToSend.append(key, formData[key]);
      }
    });

    try {
      const response = await axios.put(
        "http://127.0.0.1:8000/api/users/profile/",
        formDataToSend,
        { headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "multipart/form-data" } }
      );

      setUser(response.data);
      setEditMode(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <Container className="profile-container my-5">
  <Row className="justify-content-center">
    <Col xs={12} md={10} lg={8}>
      <Card className="profile-card shadow-lg p-4 mb-5 bg-white rounded" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Profile Details</h4>
          {editMode ? (
            <>
              <Button variant="success" className="mx-2" onClick={handleSave}>
                <FaSave /> Save
              </Button>
              <Button variant="secondary" onClick={() => setEditMode(false)}>
                <FaTimes /> Cancel
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => setEditMode(true)}>
              <FaUserEdit /> Edit
            </Button>
          )}
        </Card.Header>

        <Card.Body>
          <Row>
            {/* Profile Image */}
            <Col md={4} className="text-center mb-4 mb-md-0">
              <Image
                src={user?.profile_image ? `http://127.0.0.1:8000${user.profile_image}` : "https://via.placeholder.com/150"}
                roundedCircle
                className="profile-image"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
              />
              {editMode && (
                <Form.Control type="file" accept="image/*" className="mt-3" onChange={handleFileChange} />
              )}
            </Col>

            {/* User Details Form */}
            <Col md={8}>
              <Form>
                <Row>
                  {[{ label: "Full Name", name: "username", type: "text" }, 
                    { label: "Email", name: "email", type: "email" },
                    { label: "Mobile", name: "mobile_number", type: "text" },
                    { label: "Address", name: "address", type: "text" },
                    { label: "Gender", name: "gender", type: "text" },
                    { label: "Date of Birth", name: "dob", type: "date" }]
                    .map(({ label, name, type }, idx) => (
                      <Col sm={12} md={6} key={name}>
                        <Form.Group className="mb-3">
                          <Form.Label>{label}</Form.Label>
                          {editMode ? (
                            <Form.Control
                              type={type}
                              name={name}
                              value={formData[name] || ""}
                              onChange={handleInputChange}
                            />
                          ) : (
                            <p className="form-static-text">{user?.[name] || "Not Added"}</p>
                          )}
                        </Form.Group>
                      </Col>
                  ))}
                </Row>
              </Form>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>
  );
};

export default Profile;
