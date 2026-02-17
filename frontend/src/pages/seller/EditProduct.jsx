import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Form, Button, Container } from "react-bootstrap";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock_quantity: "",
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/products/products/${id}/`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://127.0.0.1:8000/api/products/products/${id}/`, product, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Product updated successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  return (
    <Container>
      <h2>Edit Product</h2>
      <Form onSubmit={handleUpdate}>
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" name="name" value={product.name} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" name="description" value={product.description} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Price</Form.Label>
          <Form.Control type="number" name="price" value={product.price} onChange={handleChange} required />
        </Form.Group>
        <Form.Group>
          <Form.Label>Stock Quantity</Form.Label>
          <Form.Control type="number" name="stock_quantity" value={product.stock_quantity} onChange={handleChange} required />
        </Form.Group>
        <Button variant="primary" type="submit">Update Product</Button>
      </Form>
    </Container>
  );
};

export default EditProduct;
