import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import products from "../data/products";

function Products() {
  return (
    <>
      <Navbar />

      <div className="grid md:grid-cols-3 gap-8 p-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Products;