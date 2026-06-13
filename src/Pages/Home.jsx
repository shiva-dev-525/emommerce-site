import { getProducts } from "../data/products";
import { Link } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
export default function Home() {
  const products = getProducts();
  return (
    <div className="page">
      <div className="home-hero">
        <h1 className="home-title"> Welcome to SHOP PVMB</h1>
        <p className="home-subtitle">
          Discover amazing products at great prices Hello Heyyy
        </p>
      </div>
      <div className="container">
        <h2 className="page-title">Our products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
