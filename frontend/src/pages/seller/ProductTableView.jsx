import React from "react";

const ProductTableView = ({ products, deleteProduct }) => {
  return (
    <div className="table-responsive mt-4">
      <table className="table table-striped table-bordered">
        <thead className="thead-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>
                  <img
                    src={product.image_url || "https://via.placeholder.com/50"}
                    alt={product.name}
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                </td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => alert("Edit Product")}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={(e) => deleteProduct(e, product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No products available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTableView;
