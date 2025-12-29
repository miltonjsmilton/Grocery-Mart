import React, { useState } from "react";
import "../styles/Home.css";

import { BsCart3 } from "react-icons/bs";
import { HiShoppingBag } from "react-icons/hi";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import Mainbanner from "../components/Mainbanner";
import Footer from "../components/Footer";

import banner from "../assets/greencart_assets/main_banner_bg.png";
import newbanner from "../assets/greencart_assets/main_banner_bg_sm.png";

import organicveg from "../assets/greencart_assets/organic_vegitable_image.png";
import freshfruits from "../assets/greencart_assets/fresh_fruits_image.png";
import dairyproducts from "../assets/greencart_assets/dairy_product_image.png";
import Bakery from "../assets/greencart_assets/bakery_image.png";
import instant from "../assets/greencart_assets/maggi_image.png";

import tomato from "../assets/greencart_assets/tomato_image.png";
import potato from "../assets/greencart_assets/potato_image_1.png";
import carrot from "../assets/greencart_assets/carrot_image.png";
import onion from "../assets/greencart_assets/onion_image_1.png";
import apple from "../assets/greencart_assets/apple_image.png";
import milk from "../assets/greencart_assets/amul_milk_image.png";
import cake from "../assets/greencart_assets/vanilla_muffins_image.png";
import Yippee from "../assets/greencart_assets/yippee_image.png";

function Home() {
  const [active, setActive] = useState(null);

  const categories = [
    { name: "Vegetables", img: organicveg },
    { name: "Fresh Fruits", img: freshfruits },
    { name: "Dairy Products", img: dairyproducts },
    { name: "Bakery", img: Bakery },
    { name: "Instant Product", img: instant },
  ];

  const bestsellers = [
    { name: "Tomato 1kg", price: 40, img: tomato, category: "Vegetables" },
    { name: "Potato 500g", price: 35, img: potato, category: "Vegetables" },
    { name: "Carrot 500kg", price: 38, img: carrot, category: "Vegetables" },
    { name: "Onion 500kg", price: 60, img: onion, category: "Vegetables" },
    { name: "Apple 1kg", price: 80, img: apple, category: "Fresh Fruits" },
    
    { name: "Milk 1ltr", price: 15, img: milk, category: "Dairy Products" },
    { name: "Cake Pack", price: 50, img: cake, category: "Bakery" },
    { name: "Yippee", price: 15, img: Yippee, category: "Instant Product" }
    
  ];


   const { addToCart } = useContext(CartContext);
  return (
    <>
      {/* DESKTOP BANNER */}
      <div
        className="d-none d-md-flex align-items-center mx-auto"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "70vh",
          width: "95%",
          marginTop: "20px",
          borderRadius: "10px",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-dark banner-text">
              <h1 className="fw-bold">Fresh Groceries Delivered</h1>
              <h1 className="fw-bold">Shop Fresh Vegetables,</h1>
              <h1 className="fw-bold">Fruits & Groceries Online</h1>
              <button className="btn btn-success rounded-pill px-4 mt-3 fw-bold">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BANNER */}
      <div
        className="d-flex d-md-none align-items-center"
        style={{
          backgroundImage: `url(${newbanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="container text-center text-dark">
          <h2 className="fw-bold">Fresh Groceries Delivered</h2>
          <p className="fw-semibold">
            Shop fresh vegetables, fruits & groceries online
          </p>
          <button className="btn btn-success rounded-pill px-4 fw-bold">
            Shop Now
          </button>
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="container my-5">
        <h3 className="text-center fw-bold mb-2">Shop by Category</h3>
        <div className="row justify-content-center" style={{ gap: "30px" }}>
          {categories.map((item) => (
            <div
              className="col-6 col-sm-4 col-md-2 mb-4 d-flex justify-content-center"
              key={item.name}
            >
              <div
                className={`card category-card text-center  ${
                  active === item.name ? "border-success" : ""
                }`}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "10px",
                  borderRadius:"50"
                }}
                onClick={() => setActive(item.name)}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "120px",
                    objectFit: "contain",
                    marginBottom: "10px",
                  }}
                />
                <h6 className="fw-bold mb-0">{item.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCTS FILTERED BY CATEGORY */}
      <div className="container my-5 ">
        <h3 className="text-center fw-bold ">Products</h3>
        <div className="row g-3 h-50 cart">
          {active ? (
            bestsellers
              .filter((product) => product.category === active)
              .map((product, index) => (
                <div
                  className="col-10 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
                  key={index}
                >
                  <div className="card product-card d-flex flex-column text-center p-2">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="img-fluid"
                      width="120px"
                     
                    />
                    <h6 className="mt-2 fw-bold">{product.name}</h6>
                    <p className="text-success fw-bold">₹{product.price}</p>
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
              ))
          ) : (
            <p className="text-center mt-3">
              Select a category to view products.
            </p>
          )}
        </div>
      </div>

      <Mainbanner />
      <Footer />
    </>
  );
}

export default Home;
