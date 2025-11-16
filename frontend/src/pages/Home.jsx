import React, { useEffect, useState } from "react";
import EditProductModal from "../components/EditProductModal";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);

  const [updatedProduct, setUpdatedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  //handle edit function for edit the product
  const handleEdit = (product) => {
    setUpdatedProduct(product);
    setIsModalOpen(true);
  };

  //update the product in the products state after editing

  const handleProductUpdate = (updateData) => {
    // guard against undefined update data (prevents crashes if backend response shape changes)
    if (!updateData) return;

    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.productId === updateData.productId
          ? { ...product, ...updateData } // merge changes
          : product
      )
    );
  };

  //handle delete function for delete the product
  const handleDelete = async (productId) => {
    try {
      const response = await axios.delete(`/api/deleteProduct/${productId}`);
      const data = response.data;

      if (response.status === 200 && data.success) {
        alert(data.message);
        //remove the deleted product from the products state
        setProducts(products.filter((p) => p.productId !== productId));
      }
    } catch (error) {
      alert(error.response?.data?.message || "An error occurred");
    }
  };
  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get("/api/getAllProducts");
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        🛒 Our Products
      </h1>

      {/* FLEX version */}
      <div className="flex flex-wrap justify-center gap-6">
        {products.length > 0 ? (
          products.map((p) => (
            <div
              key={p.productId}
              className="bg-white w-72 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <img
                src={p.image}
                alt={p.productName}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {p.productName}
                </h2>
                <p className="text-gray-600 text-sm mb-2">
                  Product ID: {p.productId}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-gray-900 font-bold">৳ {p.price}</p>
                  <p className="text-sm text-gray-500">Qty: {p.quantity}</p>
                </div>
              </div>
              {/* Buttons */}
              <div className="mt-4 flex gap-3">
                <button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
                  onClick={() => handleEdit(p)}
                >
                  Edit
                </button>
                <button
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition"
                  onClick={() => handleDelete(p.productId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 w-full">
            No products available.
          </p>
        )}
      </div>

      {/* Modal for editing product */}

      {isModalOpen && (
        <EditProductModal
          product={updatedProduct}
          onClose={() => setIsModalOpen(false)}
          onProductUpdate={handleProductUpdate}
        />
      )}
    </div>
  );
};

export default Home;
