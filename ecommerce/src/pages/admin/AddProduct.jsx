import React, { useState } from "react";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(product);
    alert("Product Added (frontend only)");
  };

  return (
    <div className="container mt-4">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          type="number"
          className="form-control mb-2"
          onChange={handleChange}
        />

       <input type="file" onChange={handleChange}/>

        <textarea name="description" placeholder="Product Description" rows="4" onChange={handleChange} ></textarea>

        <select
          name="category"
          className="form-control mb-2"
          onChange={handleChange}
        >
        
        
          <option>Select Category</option>
          <option>Vegetables</option>
          <option>Fruits</option>
          <option>Dairy</option>
        </select>

        <button className="btn btn-success">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
