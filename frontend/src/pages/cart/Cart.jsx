import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [coupon, setCoupon] = useState(""); // Simulating coupon application
    const navigate = useNavigate();
    const handleCheckout = () => {
        navigate("/checkout", { state: { cartItems } });
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        const accessToken = localStorage.getItem("access_token");
        if (accessToken) {
            try {
                const response = await axios.get("http://127.0.0.1:8000/api/products/cart/", {
                    headers: { Authorization: `Bearer ${accessToken}` },
                });
                setCartItems(response.data.results || response.data);
            } catch (err) {
                console.error("Error fetching cart:", err.response?.data || err);
                if (err.response && err.response.status === 401) {
                    localStorage.removeItem("access_token");
                    setError("Session expired. Please log in again.");
                }
            } finally {
                setLoading(false);
            }
        } else {
            setError("User is browsing as a guest.");
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
            return;
        }

        try {
            const accessToken = localStorage.getItem("access_token");
            await axios.patch(`http://127.0.0.1:8000/api/products/cart/update/${itemId}/`, 
                { quantity: newQuantity },
                { headers: { Authorization: `Bearer ${accessToken}` } }
            );
            fetchCart();
        } catch (error) {
            console.error("Error updating quantity:", error);
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            const accessToken = localStorage.getItem("access_token");
            await axios.delete(`http://127.0.0.1:8000/api/products/cart/remove/${itemId}/`, {
                headers: { Authorization: `Bearer ${accessToken}` },
            });
            fetchCart();
        } catch (error) {
            console.error("Error removing item:", error);
        }
    };

    const calculateTotal = () => {
        let subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.product_price) * item.quantity), 0);
        let discount = subtotal > 1000 ? 100 : 0; // ₹100 discount for orders above ₹1000
        let shippingFee = subtotal > 2000 ? 0 : 50; // Free shipping for orders above ₹2000
        let couponDiscount = coupon === "SAVE50" ? 50 : 0; // Sample coupon for ₹50 off
        let finalTotal = subtotal - discount - couponDiscount + shippingFee;

        return { subtotal, discount, couponDiscount, shippingFee, finalTotal };
    };

    if (loading) return <p className="text-center text-muted">Loading...</p>;
    if (error) return <p className="text-center text-danger">{error}</p>;

    const { subtotal, discount, couponDiscount, shippingFee, finalTotal } = calculateTotal();

    return (
        <div className="container min-vh-100">
            {/* Space below header */}
            <div className="row justify-content-center mt-5 pt-5">  
                {/* Product Details Card */}
                <div className="col-md-7">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h4 className="card-title text-center mb-4">Your Cart</h4>
                            {cartItems.length === 0 ? (
                                <p className="text-center text-muted">Your cart is empty</p>
                            ) : (
                                <div className="list-group">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="list-group-item d-flex align-items-center">
                                            <img src={item.product_image_url || "/placeholder.png"} alt={item.product_name} className="rounded me-3" style={{ width: "60px", height: "60px", objectFit: "cover" }} />
                                            <div className="flex-grow-1">
                                                <h6 className="mb-1">{item.product_name}</h6>
                                                <small className="text-muted">Product</small>
                                                <p className="fw-bold mb-0">₹{item.product_price}</p>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <button className="btn btn-outline-secondary btn-sm me-1" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                                <span className="mx-2">{item.quantity}</span>
                                                <button className="btn btn-outline-secondary btn-sm me-3" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                                <button onClick={() => removeFromCart(item.id)}><img 
                      src="/delete.png" 
                      alt="Cart" 
                      style={{ width: "30px", height: "30px", marginLeft: "10px" }} 
                    /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Order Summary Card */}
                <div className="col-md-4 mt-4 mt-md-0">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title text-center mb-3">Order Summary</h5>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between text-success">
                                    <span>Discount</span>
                                    <span>-₹{discount}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between text-success">
                                    <span>Coupon Applied</span>
                                    <span>-₹{couponDiscount}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Shipping Fee</span>
                                    <span>₹{shippingFee}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between fw-bold">
                                    <span>Total</span>
                                    <span>₹{finalTotal}</span>
                                </li>
                            </ul>
                            <button onClick={handleCheckout} className="btn btn-primary w-100 mt-3">
    Proceed to Checkout
</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Terms & Conditions */}
            <div className="w-100 text-center text-muted mt-5">  
                <p>By placing an order, you agree to our <a href="/terms" className="text-decoration-none">Terms & Conditions</a>.</p>
                <p>Need help? Contact our <a href="/support" className="text-decoration-none">support team</a>.</p>
            </div>
        </div>
    );
};

export default Cart;
