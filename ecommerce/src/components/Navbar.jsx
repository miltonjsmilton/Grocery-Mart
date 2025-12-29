import React from 'react';
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import navsearch from '../assets/search.svg'
import navcart from '../assets/greencart_assets/nav_cart_icon.svg';

import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function AdminNavbar() {
  const { cartCount } = useContext(CartContext);

  

  return (
    <nav className="navbar navbar-expand-lg  bg-light shadow-sm py-3 " >
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold text-success fs-4" to="/">
          Grocery Mart
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* Center Links */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="Allproducts">Allproducts</Link>
            </li>

            

            <li className="nav-item">
              <Link className="nav-link active" to="Contact">Contact</Link>
            </li>
          </ul>

          {/* Right: Search + Cart + Login */}
          <form className="d-flex align-items-center gap-3 ms-lg-3 mt-3 mt-lg-0">
            <img src={navsearch} alt="search" width='24'/>
            <div style={{ position: "relative", cursor: "pointer" }}>
  <img src={navcart} alt="Cart" width="24" />

  {cartCount > 0 && (
    <span
      style={{
        position: "absolute",
        top: "-8px",
        right: "-8px",
        background: "red",
        color: "white",
        borderRadius: "50%",
        fontSize: "12px",
        padding: "2px 6px",
        fontWeight: "bold"
      }}
    >
      {cartCount}
    </span>
  )}
</div>

            <button className="btn btn-success rounded-pill px-4" type="submit">
              Log In
            </button>
          </form>

        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;
