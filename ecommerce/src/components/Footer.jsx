import React from 'react'
import "./Footer.css"

function Footer() {
  return (
    <>

      {/* Full width background */}
      <div className="footer-bg ">

        <div className="container py-3 footer">
          <div className="row text-center text-md-start">

            <h3 className="text-center text-success">Grocery Mart</h3>
            <p className="text-center">
              We deliver fresh groceries and snacks straight to your door, simple and affordable.
            </p>

            {/* Quick Links */}
            <div className="col-12 col-md-4 mb-3 d-block">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li>Home</li>
                <li>Categories</li>
                <li>Best Sellers</li>
              </ul>
            </div>

            {/* Help Section */}
            <div className="col-12 col-md-4 mb-3 d-block">
              <h5>Need Help?</h5>
              <ul className="list-unstyled">
                <li>Delivery Information</li>
                <li>FAQ</li>
                <li>Contact Support</li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="col-12 col-md-4 mb-3 d-block">
              <h5>Contact Us</h5>
              <ul className="list-unstyled">
                <li>Phone: +91 98437 37267</li>
                <li>Email: support@grocerymart.com</li>
                <li>Location: Chennai, India</li>
              </ul>
            </div>

          </div>

          <hr />

          <p className="text-center mb-0">
            © 2025 Grocery Mart. All rights reserved.
          </p>
        </div>

      </div>

    </>
  )
}

export default Footer
