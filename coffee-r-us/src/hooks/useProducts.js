import { useContext, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";

function useProducts() {
  const { products, setProducts } = useContext(ProductContext);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [setProducts]);

  return { products, setProducts };
}

export default useProducts;