import React, { useState } from "react";
import axios from "axios";

const Upload = () => {
  const [productId, setProductId] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productId || !productName || !price || !quantity || !image) {
      alert("Please fill in all fields and select an image.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        "/api/upload",
        {
          productId,
          productName,
          price,
          quantity,
          image,
        },
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const data = response.data;

      if (response.status === 201 && data.success) {
        alert(data.message);
        // Reset form
        setProductId("");
        setProductName("");
        setPrice("");
        setQuantity("");
        setImage(null);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-lg p-6">
        <h1 className="text-2xl md:text-3xl font-semibold text-center text-blue-600 mb-6">
          Upload Product
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Product ID */}
          <div className="flex flex-col">
            <label htmlFor="productId" className="font-medium mb-1">
              Product ID
            </label>
            <input
              type="number"
              id="productId"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Product ID"
              required
            />
          </div>

          {/* Product Name */}
          <div className="flex flex-col">
            <label htmlFor="productName" className="font-medium mb-1">
              Product Name
            </label>
            <input
              type="text"
              id="productName"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Product Name"
              required
            />
          </div>

          {/* Price */}
          <div className="flex flex-col">
            <label htmlFor="price" className="font-medium mb-1">
              Price
            </label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Price"
              required
            />
          </div>

          {/* Quantity */}
          <div className="flex flex-col">
            <label htmlFor="quantity" className="font-medium mb-1">
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Quantity"
              required
            />
          </div>

          {/* Image */}
          <div className="flex flex-col">
            <label htmlFor="image" className="font-medium mb-1">
              Product Image
            </label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className={`mt-4 p-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition duration-200 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
