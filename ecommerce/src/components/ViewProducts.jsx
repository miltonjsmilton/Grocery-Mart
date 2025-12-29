import React from "react";
import { Link } from "react-router-dom";
import tomatoimg from "../assets/greencart_assets/tomato_image_2.png";

function ViewProduct() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* PRODUCT IMAGE */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <div
            style={{
              border: "1px solid #eee",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <img
              src={tomatoimg}  // ✅ show tomato image
              alt="Tomato"
              className="img-fluid"
            />
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="col-md-6">
          <h2 className="fw-bold">Tomato 1kg</h2>
          <h4 className="text-success">₹40</h4>

          <p className="text-muted mt-3">
            Fresh and organic tomatoes. Perfect for salads, curries, and cooking.
          </p>

          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-success px-4">
              Add to Cart
            </button>

           
          </div>
        </div>

      </div>
    </div>
  );
}

export default ViewProduct;
