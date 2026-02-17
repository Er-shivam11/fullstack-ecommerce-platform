import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Register.css";

const Register = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password2: '',
        user_type: 3, // Default to 3 (Customer)
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Extract user type from query params or determine based on URL path
    useEffect(() => {
        // Check URL parameters for user type
        const params = new URLSearchParams(location.search);
        const userType = params.get("type");

        // If "type" parameter is present, set user type and ID
        if (userType) {
            setFormData((prevData) => ({
                ...prevData,
                user_type: userType === 'seller' ? 2 : 3, // Set user type as integer (2 for Seller, 3 for Customer)
            }));
        } else {
            // Default to Customer (ID 3) or Seller based on URL path
            const userTypeFromPath = location.pathname.includes("become-a-seller") ? 2 : 3; // 2 for Seller, 3 for Customer

            setFormData((prevData) => ({
                ...prevData,
                user_type: userTypeFromPath,
            }));
        }
    }, [location.search, location.pathname]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/signup/', formData);
            setMessage('Registration successful!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            setMessage('Registration failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="register-container d-flex justify-content-center align-items-center vh-100">
            <div className="card register-card p-4">
                <div className="card-header text-center">
                    <h3>Sign Up as {formData.user_type === 2 ? 'Seller' : 'Customer'}</h3> {/* Display dynamic user type */}
                </div>
                <div className="card-body">
                    {message && (
                        <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'}`} role="alert">
                            {message}
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="username" className="form-label">Username</label>
                            <input type="text" className="form-control custom-input" id="username" name="username" value={formData.username} onChange={handleChange} required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" className="form-control custom-input" id="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input type="password" className="form-control custom-input" id="password" name="password" value={formData.password} onChange={handleChange} required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password2" className="form-label">Confirm Password</label>
                            <input type="password" className="form-control custom-input" id="password2" name="password2" value={formData.password2} onChange={handleChange} required />
                        </div>
                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                            {loading ? <span className="spinner-border spinner-border-sm"></span> : "Register"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
