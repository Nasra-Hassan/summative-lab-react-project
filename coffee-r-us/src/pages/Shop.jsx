import { useState } from "react";

import useProducts from "../hooks/useProducts";

import Sidebar from "../components/Sidebar";
import ProductList from "../components/ProductList";

function Shop() {
  const { products } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");

  // Dynamically filters coffee products as user types
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="shop-layout">
      <Sidebar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default Shop;