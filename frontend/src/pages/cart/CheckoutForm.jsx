import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = location.state?.cartItems || [];

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    paymentMethod: "upi",
  });

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const calculateTotal = () => {
    let subtotal = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );
    let discount = subtotal > 1000 ? 100 : 0;
    let shippingFee = subtotal > 2000 ? 0 : 50;
    let couponDiscount = appliedCoupon === "SAVE50" ? 50 : 0;
    let finalTotal = subtotal - discount - couponDiscount + shippingFee;

    return { subtotal, discount, shippingFee, couponDiscount, finalTotal };
  };

  const { subtotal, discount, shippingFee, couponDiscount, finalTotal } =
    calculateTotal();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE50") {
      setAppliedCoupon("SAVE50");
    } else {
      alert("Invalid coupon!");
    }
    setCoupon("");
  };

  const placeOrder = async () => {
    const { fullName, mobile, address, pinCode } = formData;

    if (!fullName || !mobile || !address || !pinCode) {
      alert("Please fill all required fields.");
      return;
    }

    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      alert("Please log in to place an order.");
      navigate("/login");
      return;
    }

    const profileResponse = await axios.get(
      "http://127.0.0.1:8000/api/users/profile/",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    const userId = profileResponse.data.id;
    const requestData = {
      user: userId,
      first_name: fullName.split(" ")[0],
      last_name: fullName.split(" ").slice(1).join(" ") || " ",
      email: formData.email,
      address: formData.address,
      city: formData.city,
      cart: cartItems.map((item) => ({
        product_id: item?.id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/orders/checkout/",
        requestData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        alert("Order Placed Successfully!");
        navigate("/");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center pt-24">
        <h2 className="text-xl font-semibold mb-4">Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/cart")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
        >
          Go Back to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12 lg:px-20 bg-gray-50">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Shipping Form */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold mb-4 text-center">Shipping Details</h3>
            <div className="space-y-3">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email (Optional)"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="pinCode"
                  placeholder="PIN Code"
                  value={formData.pinCode}
                  onChange={handleInputChange}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold mb-4 text-center">Payment Method</h3>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="upi">UPI / Debit / Credit Card</option>
              <option value="cod">Cash on Delivery</option>
              <option value="netbanking">Net Banking</option>
            </select>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold mb-4 text-center">Order Summary</h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </li>
              <li className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-₹{discount}</span>
              </li>
              <li className="flex justify-between text-green-600">
                <span>Coupon Applied</span>
                <span>-₹{couponDiscount}</span>
              </li>
              <li className="flex justify-between">
                <span>Shipping Fee</span>
                <span>₹{shippingFee}</span>
              </li>
              <li className="flex justify-between font-bold">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </li>
            </ul>

            <div className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={applyCoupon}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
              >
                Apply
              </button>
            </div>

            <button
              onClick={placeOrder}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full mt-4 py-2 rounded text-sm"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
