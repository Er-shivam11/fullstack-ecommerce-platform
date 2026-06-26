import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    fetch(`http://127.0.0.1:8000/api/orders/order/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch order");
        return res.json();
      })
      .then(setOrder)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (!order) return <p className="text-center mt-10">Loading...</p>;

  const totalAmount = order.order_details.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Order #{order.id}</h1>

      <div className="space-y-1 text-sm">
        <p>
          Status:{" "}
          <span className="font-semibold text-indigo-600">
            {order.status}
          </span>
        </p>
        <p>
          Payment:{" "}
          <span className="font-semibold">{order.payment_status}</span>
        </p>
        <p>
          Total:{" "}
          <span className="font-semibold">₹{totalAmount}</span>
        </p>
        <p>
          Placed on:{" "}
          {new Date(order.created).toLocaleString()}
        </p>
      </div>

      <hr className="my-4" />

      <h2 className="font-semibold mb-3">Items</h2>

      <div className="space-y-2">
        {order.order_details.map((item, index) => (
          <div
            key={index}
            className="flex justify-between border p-3 rounded text-sm"
          >
            <span>
              {item.product_name} × {item.quantity}
            </span>
            <span className="font-medium">
              ₹{item.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetail;