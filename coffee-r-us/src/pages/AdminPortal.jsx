import ProductForm from "../components/ProductForm";
import { addProduct } from "../services/api";

function AdminPortal() {
  async function handleAdd(product) {
    await addProduct(product);

    alert("Coffee added successfully");
  }

  return (
    <div className="admin-page">
      <div className="admin-card">
        <ProductForm onSubmit={handleAdd} />
      </div>
    </div>
  );
}

export default AdminPortal;