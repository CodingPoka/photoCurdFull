import React, { useState, useEffect } from "react";
import axios from "axios";

const EditProductModal = ({ product, onClose, onProductUpdate }) => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  // `image` keeps the current image path (string). `selectedFile` holds a new File if user chooses one.
  const [image, setImage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // pre-fill input fields when product changes
  useEffect(() => {
    if (product) {
      setProductName(product.productName || "");
      setPrice(product.price || "");
      setQuantity(product.quantity || "");
      setImage(product.image || "");
      // set preview to current image path so user sees existing image
      setPreview(product.image || "");
    }
  }, [product]);

  // release object URL when selectedFile changes or component unmounts
  useEffect(() => {
    if (!selectedFile) return;
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Use FormData so we can send a file (multipart/form-data)
      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("price", price);
      formData.append("quantity", quantity);

      // If user selected a file, append it under the field name `image` (backend expects this)
      if (selectedFile) {
        formData.append("image", selectedFile);
      }

      const response = await axios.put(
        `/api/updateProduct/${product.productId}`,
        formData,
        {
          // Let axios set the correct Content-Type with boundary for FormData
          headers: { "Accept": "application/json" },
        }
      );

      if (response.data.success) {
        alert("Product updated successfully!");
        // backend returns the updated product in `product`
        onProductUpdate(response.data.product);
        onClose(); // close modal
      } else {
        alert("Failed to update product");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-96 p-6 relative">
        <h2 className="text-xl font-semibold mb-4">Edit Product</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="border px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border px-3 py-2 rounded"
            required
          />
          {/* Show preview (either existing URL or selected file object URL) */}
          {preview && (
            <div className="mb-2">
              <img
                src={preview}
                alt="preview"
                className="h-32 w-full object-cover rounded"
              />
            </div>
          )}

          {/* File input for uploading a new image */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files && e.target.files[0];
              setSelectedFile(file || null);
            }}
            className="border px-3 py-2 rounded"
          />
          <p className="text-xs text-gray-500">Choose a file to replace the current image.</p>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;
