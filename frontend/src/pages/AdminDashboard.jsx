import React, { useState, useEffect } from "react";
import api from "../config/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);

  // Add New Product Form State
  const [newProduct, setNewProduct] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "Electronics",
    countInStock: 10,
    rating: 4.5,
  });

  // Calling products from the Backend
  const fetchProducts = () => {
    api
      .post("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // New Product Submission Handler
  const handleAddProduct = (e) => {
    e.preventDefault();

    // Number the numbers before sending the data to the backend
    const productData = {
      ...newProduct,
      price: Number(newProduct.price),
      countInStock: Number(newProduct.countInStock),
    };

    api
      .post("/api/products", productData)
      .then(() => {
        alert("New product added successfully!");
        fetchProducts(); // To refresh the list instantly
        setNewProduct({
          title: "",
          description: "",
          price: "",
          image: "",
          category: "Electronics",
          countInStock: 10,
          rating: 4.5,
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Unable to add product! Please try again.");
      });
  };

  // Product Delete Handler
  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      api
        .delete(`\/api/products/${id}`)
        .then(() => fetchProducts())
        .catch((err) => console.error("Error deleting product:", err));
    }
  };

  return (
    <div className="p-6 bg-[#eaeded] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">
          Admin Product Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/*  New Product Add FORM */}
          <div className="bg-white p-6 rounded-lg shadow-sm h-fit border border-gray-200">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">
              New product addition
            </h2>
            <form onSubmit={handleAddProduct} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Product name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Wireless Headphones"
                  required
                  value={newProduct.title}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, title: e.target.value })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Price ($ Price)
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 99.99"
                  required
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Image URL (Image Link)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  required
                  value={newProduct.image}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image: e.target.value })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Category
                </label>
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Jewelry">Jewelry</option>
                  <option value="Home & Kitchen">Home & Kitchen</option>
                  <option value="Fashion">Fashion</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Quantity (In Stock)
                </label>
                <input
                  type="number"
                  required
                  value={newProduct.countInStock}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      countInStock: e.target.value,
                    })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Description (Description)
                </label>
                <textarea
                  placeholder="Detailed description of the product..."
                  rows="3"
                  required
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full border p-2 rounded text-sm outline-none focus:border-[#f0c14b]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#ffd814] hover:bg-[#f7ca00] py-2 rounded-md font-bold text-sm cursor-pointer shadow-sm transition-all active:scale-95"
              >
                + Add Product
              </button>
            </form>
          </div>

          {/* 2. List of registered products TABLE */}
          <div className="bg-white p-6 rounded-lg shadow-sm lg:col-span-2 overflow-x-auto border border-gray-200">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">
              registered products ({products.length})
            </h2>
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b bg-gray-100 text-gray-600">
                  <th className="p-3">img</th>
                  <th className="p-3">product name</th>
                  <th className="p-3">price</th>
                  <th className="p-3">category</th>
                  <th className="p-3">action</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-4 text-center text-gray-500">
                      There is no subscription product.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => {
                    const prodId = product.id || product._id;
                    return (
                      <tr
                        key={prodId}
                        className="border-b hover:bg-gray-50 transition-all"
                      >
                        <td className="p-3">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-12 h-12 object-contain rounded"
                          />
                        </td>
                        <td className="p-3 font-medium text-gray-800 max-w-xs truncate">
                          {product.title}
                        </td>
                        <td className="p-3 text-[#B12704] font-bold">
                          ${product.price}
                        </td>
                        <td className="p-3 text-gray-600">
                          {product.category}
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => handleDeleteProduct(prodId)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold cursor-pointer shadow-sm transition-all active:scale-95"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
