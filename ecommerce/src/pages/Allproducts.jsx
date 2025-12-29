import React from 'react';
import '../styles/Allproducts.css';
import { useContext } from "react";
import { CartContext } from "../context/CartContext";



import { BsCart3 } from "react-icons/bs";
import { HiShoppingBag } from "react-icons/hi";

import tomato from "../assets/greencart_assets/tomato_image.png";
import potato from "../assets/greencart_assets/potato_image_1.png";
import carrot from "../assets/greencart_assets/carrot_image.png";
import onion from "../assets/greencart_assets/onion_image_1.png";
import spinach from "../assets/greencart_assets/spinach_image_1.png";
import Apple from "../assets/greencart_assets/apple_image.png";
import Milk from "../assets/greencart_assets/amul_milk_image.png";
import Cola from "../assets/greencart_assets/coca_cola_image.png";
import Basmati from "../assets/greencart_assets/basmati_rice_image.png";
import Yogurt from "../assets/greencart_assets/yogurt_image_1.png";
import Yippee from "../assets/greencart_assets/yippee_image.png";
import Cake from "../assets/greencart_assets/vanilla_muffins_image.png";

function Allproducts() {

  const bestsellers = [
    { name: "Tomato", price: 40, img: tomato, category: "Vegetables" },
    { name: "Potato", price: 35, img: potato, category: "Vegetables" },
    { name: "Carrot", price: 38, img: carrot, category: "Vegetables" },
    { name: "Onion", price: 60, img: onion, category: "Vegetables" },
    { name: "Spinach", price: 15, img: spinach, category: "Vegetables" },
    { name: "Apple", price: 80, img: Apple, category: "Fruits" },
    { name: "Milk", price: 15, img: Milk, category: "Dairy" },
    { name: "Yogurt", price: 15, img: Yogurt, category: "Dairy" },
    { name: "Cola", price: 60, img: Cola, category: "Beverages" },
    { name: "Basmati Rice", price: 35, img: Basmati, category: "Grains" },
    { name: "Yippee", price: 15, img: Yippee, category: "Instant Foods" },
    { name: "Cake", price: 15, img: Cake, category: "Snacks" }
  ];

  const getUnit = (category) => {
    switch (category) {
      case "Vegetables":
      case "Fruits":
      case "Grains":
        return "/ kg";
      case "Dairy":
        return "/ ltr";
      case "Beverages":
        return "/ bottle";
      case "Instant Foods":
      case "Snacks":
        return "/ pack";
      default:
        return "";
    }
  };


  const { addToCart } = useContext(CartContext);
  

  return (
    <div>
      <div className="container my-5 allproducts">
        <h3 className="text-center fw-bold mb-4">All Products</h3>

        <div className="row g-3">
          {bestsellers.map((item, index) => (
            <div
              className="col-10 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
              key={index}
            >
              <div className="card product-card d-flex flex-column">
                <img
                  src={item.img}
                  alt={item.name}
                  className="product-img mx-auto mt-2"
                />

                <div className="card-body d-flex flex-column text-center p-2">
                  <h6 className="fw-bold fs-5 mb-1">{item.name}</h6>

                  <p className="text-success fw-bold mb-1">
                    ₹{item.price} {getUnit(item.category)}
                  </p>

                  <p className="fs-6 mb-2 text-muted">{item.category}</p>

                <div className="d-flex justify-content-center gap-4 mt-2 p-3 text-success">
      <button
        onClick={addToCart}
        className="btn btn-outline-success"
        style={{ display: "flex", alignItems: "center", gap: "8px", width:"90px", height:"30PX",fontSize:"15px" }}
      >
        <BsCart3 size={20} />
        Cart
      </button>
    </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Allproducts;
