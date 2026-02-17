import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Card, Button, Form, Spinner, ProgressBar, Alert } from "react-bootstrap";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";

const ShopSetup = () => {
    const [shopExists, setShopExists] = useState(false);
    const [storeName, setStoreName] = useState("");
    const [bio, setBio] = useState("");
    const [storeLogo, setStoreLogo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/users/seller/shopsetup/", {
            headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` },
        })
        .then((response) => {
            setShopExists(true);
            setStoreName(response.data.store_name);
            setBio(response.data.bio);
        })
        .catch(() => setShopExists(false))
        .finally(() => setLoading(false));
    }, []);

    const { getRootProps, getInputProps } = useDropzone({
        accept: "image/*",
        multiple: false,
        onDrop: (acceptedFiles) => setStoreLogo(acceptedFiles[0]),
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploadProgress(20);

        const formData = new FormData();
        formData.append("store_name", storeName);
        formData.append("bio", bio);
        if (storeLogo) formData.append("store_logo", storeLogo);

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/users/seller/shopsetup/",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
                        "Content-Type": "multipart/form-data",
                    },
                    onUploadProgress: (progressEvent) => {
                        let percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        setUploadProgress(percent);
                    },
                }
            );

            setMessage({ text: "Shop setup successfully!", type: "success" });
            setShopExists(true);
            setTimeout(() => navigate("/seller-dashboard"), 2000);
        } catch (error) {
            setMessage({ text: "Failed to setup shop. Please try again.", type: "danger" });
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    return (
        <motion.div
            className="d-flex justify-content-center align-items-center vh-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Card className="p-4 shadow-lg rounded-lg" style={{ maxWidth: "500px", width: "100%" }}>
                {shopExists ? (
                    <motion.div initial={{ y: 50 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
                        <Card.Body>
                            <h2 className="text-center mb-4">Welcome to Your Shop</h2>
                            <p><strong>Store Name:</strong> {storeName}</p>
                            <p><strong>Bio:</strong> {bio}</p>
                            <Alert variant="info">Your shop is already set up!</Alert>
                        </Card.Body>
                    </motion.div>
                ) : (
                    <motion.form onSubmit={handleSubmit} initial={{ y: 50 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
                        <Card.Header className="text-center bg-primary text-white">
                            <h3>Setup Your Shop</h3>
                        </Card.Header>
                        <Card.Body>
                            {message && <Alert variant={message.type}>{message.text}</Alert>}

                            <Form.Group className="mb-3">
                                <Form.Label>Store Name</Form.Label>
                                <Form.Control 
                                    type="text" 
                                    placeholder="Enter your store name" 
                                    value={storeName} 
                                    onChange={(e) => setStoreName(e.target.value)} 
                                    required 
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Short Bio</Form.Label>
                                <Form.Control 
                                    as="textarea" 
                                    rows={3} 
                                    placeholder="Describe your store" 
                                    value={bio} 
                                    onChange={(e) => setBio(e.target.value)} 
                                    required 
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Upload Store Logo</Form.Label>
                                <div 
                                    {...getRootProps()} 
                                    className="border p-3 text-center rounded bg-light"
                                    style={{ cursor: "pointer" }}
                                >
                                    <input {...getInputProps()} />
                                    {storeLogo ? (
                                        <p className="text-success">{storeLogo.name}</p>
                                    ) : (
                                        <p className="text-muted">Drag & Drop or Click to Upload</p>
                                    )}
                                </div>
                            </Form.Group>

                            {uploadProgress > 0 && <ProgressBar animated now={uploadProgress} className="mb-3" />}

                            <Button type="submit" variant="success" className="w-100">
                                Create Shop
                            </Button>
                        </Card.Body>
                    </motion.form>
                )}
            </Card>
        </motion.div>
    );
};

export default ShopSetup;
