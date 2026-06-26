const OrderItemCard = ({ order, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="border rounded-lg p-4 cursor-pointer hover:shadow-md transition bg-white"
    >
      <div className="flex justify-between">
        <div>
          <p className="font-medium">Order #{order.id}</p>
          <p className="text-sm text-gray-500">
            {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="text-right">
          <p className="font-semibold">₹{order.total_amount}</p>
          <span className="text-sm px-2 py-1 rounded bg-green-100 text-green-700">
            {order.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderItemCard;