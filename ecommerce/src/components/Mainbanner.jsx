import React from "react";
import "./Mainbanner.css";

import bottombanner from "../assets/greencart_assets/bottom_banner_image.png";
import bottombannersm from "../assets/greencart_assets/bottom_banner_image_sm.png";

import deliverytruck from "../assets/greencart_assets/delivery_truck_icon.svg";
import freshnessicon from "../assets/greencart_assets/leaf_icon.svg";
import trusticon from "../assets/greencart_assets/trust_icon.svg";

function Mainbanner() {
  return (
    <>
      {/* ================= DESKTOP  ================= */}
      <div
        className="d-none d-md-flex align-items-center mx-auto main-banner"
        style={{ backgroundImage: `url(${bottombanner})` }}
      >
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-md-5 text-content">
              <h3 className="text-success mb-3">Why choose us?</h3>


              <div className="d-flex gap-3 mb-3">
                <img src={deliverytruck} alt="" width="60" />
                <div>
                  <h5 className="mb-1">Fastest Delivery</h5>
                  <p className="mb-0">Groceries delivered in 30 minutes</p>
                </div>
              </div>

              <div className="d-flex gap-3 mb-3">
                <img src={freshnessicon} alt="" width="60" />
                <div>
                  <h5 className="mb-1">Freshness Guaranteed</h5>
                  <p className="mb-0">Fresh produce from the source</p>
                </div>
              </div>

              <div className="d-flex gap-3">
                <img src={trusticon} alt="" width="60" />
                <div>
                  <h5 className="mb-1">Affordable Prices</h5>
                  <p className="mb-0">Best value for money</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE (TEXT ON IMAGE TOP) ================= */}
      <div className="d-md-none mobile-banner-wrapper">
        <img
          src={bottombannersm}
          alt="Mobile banner"
          className="img-fluid w-100"
        />

        {/* Text overlay */}
        <div className="mobile-text-overlay">
          <h4 className="text-success mb-2">Why choose us?</h4>

          <div className="d-flex gap-2 mb-2">
            <img src={deliverytruck} alt="" width="40" />
            <span>Fastest delivery in 30 minutes</span>
          </div>

          <div className="d-flex gap-2 mb-2">
            <img src={freshnessicon} alt="" width="40" />
            <span>Freshness guaranteed</span>
          </div>

          <div className="d-flex gap-2">
            <img src={trusticon} alt="" width="40" />
            <span>Affordable prices</span>
          </div>
        </div>
      </div>


      
    </>
  );
}

export default Mainbanner;
