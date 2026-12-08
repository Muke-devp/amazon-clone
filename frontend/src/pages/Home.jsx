import { useState, useEffect } from "react";
import api from "../config/api";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Home = ({
  searchTerm = "",
  selectedCategory = "All",
  setSelectedCategory,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/api/products");
        setProducts(response.data);
      } catch (err) {
        setError("Failed to fetch products. Make sure backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and Category Filter Logic
  const filteredProducts = products.filter((product) => {
    const titleMatch = product.title
      ? product.title.toLowerCase().includes((searchTerm || "").toLowerCase())
      : false;

    const categoryMatch =
      !selectedCategory ||
      selectedCategory === "All" ||
      (product.category &&
        product.category.toLowerCase() === selectedCategory.toLowerCase());

    return titleMatch && categoryMatch;
  });

  const categories = ["All", "Electronics", "Jewelry", "Clothing"];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-lg font-semibold text-gray-600">
          Loading products...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-red-500 font-semibold">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      {/* Banner */}
      <div className="bg-slate-800 text-white p-8 rounded-lg mb-6 shadow-md">
        <h1 className="text-3xl font-bold mb-2">Welcome to Amazon Clone</h1>
        <p className="text-gray-300">
          Explore our wide range of products with the best deals.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory && setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? "bg-amber-500 text-slate-900"
                : "bg-gray-200 text-slate-700 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <h2 className="text-2xl font-bold mb-6 text-slate-800">
        {searchTerm
          ? `Search Results for "${searchTerm}"`
          : "Featured Products"}
      </h2>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No products found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const productId = product._id || product.id;
            return (
              <div
                key={productId}
                className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col justify-between"
              >
                {/* Product Content Details */}
                <div>
                  <Link to={`/product/${productId}`}>
                    <div className="h-48 w-full flex items-center justify-center bg-gray-50 rounded mb-4 overflow-hidden cursor-pointer">
                      <img
                        src={product.image || "https://via.placeholder.com/150"}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>

                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {product.category || "General"}
                  </span>
                  <h3 className="font-semibold text-slate-800 text-base mb-2 line-clamp-2">
                    {product.title}
                  </h3>

                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">(4.5)</span>
                  </div>

                  <div className="text-xl font-bold text-slate-900 mb-4">
                    ${product.price}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold py-2 px-4 rounded flex items-center justify-center space-x-2 transition-colors active:scale-95 mt-auto"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Home;
