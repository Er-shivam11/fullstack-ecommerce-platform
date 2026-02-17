import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const UserEdit = () => {
    const { id } = useParams();
    const [user, setUser] = useState({ username: '', email: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const accessToken = localStorage.getItem("access_token");

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        if (!accessToken) {
            alert("Please log in");
            navigate("/login");
            return;
        }
        try {
            const response = await axios.get(
                `http://127.0.0.1:8000/api/users/admin/users/${id}/`,
                { headers: { Authorization: `Bearer ${accessToken}` } }
            );
            setUser(response.data);
        } catch (error) {
            console.error(error);
            setError("Failed to load user data");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSave = async () => {
        if (!accessToken) {
            alert("Please log in");
            navigate("/login");
            return;
        }
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/users/admin/users/${id}/`,
                user,
                { headers: { Authorization: `Bearer ${accessToken}` } }
            );
            navigate('/admin/users');
        } catch (error) {
            console.error(error);
            setError("Failed to update user data");
        }
    };

    return (
        <div className="container mt-5 user-edit-container">
            <h1 className="mb-4 title-animation">Edit User</h1>
            {error && <div className="alert alert-danger fade-in-alert">{error}</div>}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div>
                    <label className="form-label">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                        className="form-control mb-3"
                    />

                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                        className="form-control mb-3"
                    />

                    <button onClick={handleSave} className="btn btn-primary animate-btn">Save Changes</button>
                </div>
            )}
        </div>
    );
};

export default UserEdit;
