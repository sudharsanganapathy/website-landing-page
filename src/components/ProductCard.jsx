import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="shadow-lg rounded-xl overflow-hidden">
      <img
        src={product.image}
        alt={product.title}
        className="h-72 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold">
          {product.title}
        </h2>

        <p className="text-gray-500 mt-2">
          ₹ {product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 duration-300"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;