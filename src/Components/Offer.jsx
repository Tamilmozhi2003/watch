import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image24 from "../assets/images/cont.jpg";
function offer() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: '#b1691c' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
        TIMECRAFT
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              <li className="nav-item mx-2">
                              <Link to="/Offer" className="nav-link text-black d-flex align-items-center">Offer</Link>
                            </li>
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<div class="container my-5">
  <div class="text-center mb-5">
    <h2 class="fw-bold">Offers & Deals</h2>
    <p class="text-muted">Grab exciting discounts on premium watches for a limited time.</p>
  </div>

  <div class="row g-4">

    
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">🔥</div>
        <h5 class="fw-bold">Flat 40% OFF</h5>
        <p class="small text-muted mb-2">
          Enjoy up to 40% discount on selected premium watches.
        </p>
        <p class="fw-bold mb-0">Use Code: SAVE40</p>
      </div>
    </div>

   
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">🎁</div>
        <h5 class="fw-bold">Free Delivery</h5>
        <p class="small text-muted mb-2">
          Get free shipping on all orders above ₹999.
        </p>
        <p class="fw-bold mb-0">No Coupon Required</p>
      </div>
    </div>

   
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">💥</div>
        <h5 class="fw-bold">Buy 1 Get 50% OFF</h5>
        <p class="small text-muted mb-2">
          Get 50% OFF on your second watch purchase.
        </p>
        <p class="fw-bold mb-0">Limited Time Only</p>
      </div>
    </div>

   
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">⏰</div>
        <h5 class="fw-bold">Flash Sale</h5>
        <p class="small text-muted mb-2">
          Extra 20% OFF on smart watches today only.
        </p>
        <p class="fw-bold mb-0">Ends Tonight</p>
      </div>
    </div>

   
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">💳</div>
        <h5 class="fw-bold">Extra 10% OFF</h5>
        <p class="small text-muted mb-2">
          Get additional 10% OFF on prepaid orders.
        </p>
        <p class="fw-bold mb-0">UPI / Card Payments</p>
      </div>
    </div>

    
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm p-4 text-center">
        <div class="fs-1 mb-2">🎉</div>
        <h5 class="fw-bold">Festival Sale</h5>
        <p class="small text-muted mb-2">
          Special festive discounts on trending watch collections.
        </p>
        <p class="fw-bold mb-0">Limited Period Offer</p>
      </div>
    </div>

  </div>
</div>

<div class="container my-5">
  <h2 class="text-center fw-bold mb-4">Our Services</h2>
  <p class="text-center text-muted mb-5">
    We provide reliable services to make your watch shopping smooth, safe, and enjoyable.
  </p>

  <div class="row g-4">

    
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🚚</div>
        <h6 class="fw-bold">Free Delivery</h6>
        <p class="small text-muted mb-0">
          Fast and secure delivery on all watch orders above ₹999.
        </p>
      </div>
    </div>

   
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🛡️</div>
        <h6 class="fw-bold">1-Year Warranty</h6>
        <p class="small text-muted mb-0">
          All our watches come with genuine brand warranty.
        </p>
      </div>
    </div>

   
   
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🔁</div>
        <h6 class="fw-bold">Easy Returns</h6>
        <p class="small text-muted mb-0">
          7-day easy return & replacement policy available.
        </p>
      </div>
    </div>

    
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">💳</div>
        <h6 class="fw-bold">Secure Payments</h6>
        <p class="small text-muted mb-0">
          100% secure payment with UPI, cards & net banking.
        </p>
      </div>
    </div>

   
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🎁</div>
        <h6 class="fw-bold">Gift Packaging</h6>
        <p class="small text-muted mb-0">
          Premium gift box packing for special occasions.
        </p>
      </div>
    </div>

    
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🧰</div>
        <h6 class="fw-bold">After-Sales Support</h6>
        <p class="small text-muted mb-0">
          Friendly support for repairs & service queries.
        </p>
      </div>
    </div>

    
    
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🧾</div>
        <h6 class="fw-bold">Order Tracking</h6>
        <p class="small text-muted mb-0">
          Track your watch delivery in real-time.
        </p>
      </div>
    </div>

   
    <div class="col-6 col-md-3" data-aos="flip-up">
      <div class="card border-0 shadow-sm text-center p-4 h-100 service-card">
        <div class="fs-1 mb-2">🤝</div>
        <h6 class="fw-bold">Customer Support</h6>
        <p class="small text-muted mb-0">
          Dedicated support team to assist you anytime.
        </p>
      </div>
    </div>

  </div>
</div>

<footer class="bg-dark text-white pt-5">
  <div class="container">
    <div class="row gy-4">

     
      <div class="col-12 col-md-4">
        <h4 class="fw-bold">TIME CRAFT</h4>
        <p class="small text-white-50">
          Premium watches crafted for every moment. Discover timeless designs, modern styles, and reliable performance.
        </p>
      </div>

     
      <div class="col-6 col-md-2">
        <h6 class="fw-bold">Quick Links</h6>
        <ul class="list-unstyled small">
          <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
    <li><Link to="/Products" className="text-white-50 text-decoration-none">Product</Link></li>
    <li><Link to="/About" className="text-white-50 text-decoration-none">About Us</Link></li>
    <li><Link to="/Offer" className="text-white-50 text-decoration-none">Offer</Link></li>
    <li><Link to="/Contact" className="text-white-50 text-decoration-none">Contact</Link></li>
        </ul>
      </div>

  
      <div class="col-6 col-md-3">
        <h6 class="fw-bold">Categories</h6>
        <ul class="list-unstyled small">
          <li><a href="#" class="text-white-50 text-decoration-none">Men's Watches</a></li>
          <li><a href="#" class="text-white-50 text-decoration-none">Women's Watches</a></li>
          <li><a href="#" class="text-white-50 text-decoration-none">Smart Watches</a></li>
          <li><a href="#" class="text-white-50 text-decoration-none">Luxury Watches</a></li>
        </ul>
      </div>

     
      <div class="col-12 col-md-3">
        <h6 class="fw-bold">Contact</h6>
        <p class="small text-white-50 mb-1">📍 Chennai, Tamil Nadu</p>
        <p class="small text-white-50 mb-1">📞 +91 98765 43210</p>
        <p class="small text-white-50 mb-2">✉️ support@timecraft.com</p>

        
      </div>
     </div>
     

    <hr class="border-secondary my-4"/>

    <div class="text-center small text-white-50 pb-3">
      © 2026 Time Craft. All rights reserved.
    </div>
  </div>
</footer>



       </>
  );
}

export default offer;