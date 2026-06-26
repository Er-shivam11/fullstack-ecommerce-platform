import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderItemCard from "./OrderItemCard";

const OrderList = ({ isSeller = false }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setError("Unauthorized. Please login again.");
      setLoading(false);
      return;
    }

    const url = isSeller
      ? "http://127.0.0.1:8000/api/orders/seller/"
      : "http://127.0.0.1:8000/api/orders/";

    const fetchOrders = async () => {
      try {
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await res.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [isSeller]);

  if (loading) {
    return <p className="text-center py-10">Loading orders...</p>;
  }

  if (error) {
    return <p className="text-center py-10 text-red-600">{error}</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        {isSeller ? "Seller Orders" : "My Orders"}
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center">No orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <OrderItemCard
              key={order.id}
              order={order}
              onClick={() => navigate(`/orders/${order.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;