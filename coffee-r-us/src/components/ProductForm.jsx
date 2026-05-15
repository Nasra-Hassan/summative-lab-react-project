import { useId, useRef, useState } from "react";

function ProductForm({ onSubmit }) {
  const nameId = useId();

  const inputRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    origin: "",
    price: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit(formData);

    inputRef.current.focus();
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label htmlFor={nameId}>Coffee Name</label>

      <input
        ref={inputRef}
        id={nameId}
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <label>Description</label>

      <input
        type="text"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <label>Origin</label>

      <input
        type="text"
        name="origin"
        value={formData.origin}
        onChange={handleChange}
      />

      <label>Price</label>

      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ProductForm;