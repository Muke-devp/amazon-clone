import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../config/api";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`\/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="p-10 text-center font-bold">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-10 text-center text-red-500 font-bold">
        {" "}
        Product not found!{" "}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white my-8 rounded-lg shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* 1. product img */}
      <div className="flex justify-center items-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-96 object-contain"
        />
      </div>

      {/*2. Product Information and Add to Cart*/}
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">{product.title}</h1>
        <p className="text-sm text-gray-500">Category: {product.category}</p>
        <p className="text-2xl font-bold text-[#B12704]">${product.price}</p>

        <p className="text-gray-700 text-sm leading-relaxed border-t border-b py-4">
          {product.description}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-[#ffd814] hover:bg-[#f7ca00] text-black font-bold py-2 px-6 rounded-full w-fit shadow-sm transition-all active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
