import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("access_token");

  // Fetch All Users
  const fetchUsers = async () => {
    if (!accessToken) {
      alert("Please log in");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/users/admin/users/",
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setUsers(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch users");
    }
  };

  // Delete User by ID
  const deleteUser = async (userId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/users/admin/user/${userId}/`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setUsers(users.filter((user) => user.id !== userId));
    } catch (err) {
      console.error(err);
      setError("Failed to delete user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container mt-5 user-list-container">
      <h1 className="mb-4 title-animation">User Management</h1>
      {error && <div className="alert alert-danger fade-in-alert">{error}</div>}
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="row-animation">
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <button className="btn btn-primary me-2 animate-btn" onClick={() => navigate(`/admin/users/${user.id}`)}>Edit</button>
                  <button className="btn btn-danger animate-btn" onClick={() => deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
