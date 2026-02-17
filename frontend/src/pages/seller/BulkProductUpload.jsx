import React, { useState } from "react";

const BulkProductUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file.");
      return;
    }
  
    const formData = new FormData();
    formData.append("file", file);
  
    try {
      const response = await fetch("http://127.0.0.1:8000/api/products/bulk-upload/", {
        method: "POST",
        body: formData,
      });
  
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
        setError("");
      } else {
        console.error("Upload Error:", data);
        setError(data.error || "An error occurred.");
      }
    } catch (err) {
      console.error("Network Error:", err);
      setError("Failed to upload file. Please try again.");
    }
  };
  

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-xl font-semibold mb-4">Bulk Product Upload</h2>
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="mb-2 border p-2"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Upload CSV
      </button>
      {message && <p className="text-green-500 mt-2">{message}</p>}
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default BulkProductUpload;
