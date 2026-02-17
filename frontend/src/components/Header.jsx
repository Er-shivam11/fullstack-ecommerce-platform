import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Header = ({ isAuthenticated, setIsAuthenticated, userType, setUserName, userRole }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  // Function to check authentication status
  const checkAuthStatus = () => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      setIsAuthenticated(false);
      setUserName("");
    }
  };

  useEffect(() => {
    checkAuthStatus();
    const protectedRoutes = ["/profile", "/cart", "/users", "/products"];
    if (!isAuthenticated && protectedRoutes.includes(location.pathname)) {
      navigate("/login");
    }
  }, [isAuthenticated, location.pathname]);

  // Logout function
  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) {
      alert("No active session found!");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/users/logout/",
        { refresh: refreshToken },
        { headers: { "Content-Type": "application/json" } }
      );
      alert("Successfully logged out!");
    } catch (error) {
      alert("Logout failed! Please try again.");
    }

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_role");

    setIsAuthenticated(false);
    setUserName("");
    navigate("/login");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          E-Commerce
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="navbarNav"
          onClick={() => setIsNavCollapsed(!isNavCollapsed)}
        />
        <Navbar.Collapse id="navbarNav" className={isNavCollapsed ? "" : "show"}>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            
            {isAuthenticated && (
            <>
              {userType === 1 && (
                <Nav.Link as={Link} to="/admin-dashboard">Admin Dashboard</Nav.Link>
              )}
              {userType === 2 && (
                <Nav.Link as={Link} to="/seller-dashboard">Seller Dashboard</Nav.Link>
              )}
              {userType === 3 && (
                <Nav.Link as={Link} to="/customer-dashboard">Customer Dashboard</Nav.Link>
              )}
            </>
          )}

            {/* Authenticated User Options */}
            {isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/products">Products</Nav.Link>
                <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                <Button variant="outline-light" className="ms-2" onClick={handleLogout}>
                  Logout
                </Button>
                <Nav.Link as={Link} to="/cart">
                  <img src="/cart.png" alt="Cart" style={{ width: "30px", height: "30px", marginLeft: "10px" }} />
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/products">Products</Nav.Link>
                <Nav.Link as={Link} to="/register?type=customer">Register</Nav.Link>
                <Nav.Link as={Link} to="/register?type=seller">Become a Seller</Nav.Link>
                <Nav.Link as={Link} to="/cart">
                  <img src="/cart.png" alt="Cart" style={{ width: "30px", height: "30px", marginLeft: "10px" }} />
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
