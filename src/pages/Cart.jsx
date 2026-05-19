import { useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-4xl font-bold mb-6">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 mb-4 border p-4 rounded-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 object-cover rounded"
              />

              <div>
                <h2 className="font-semibold">
                  {item.title}
                </h2>

                <p>₹ {item.price}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;