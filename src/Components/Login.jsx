import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image25 from "../assets/images/login.jpg";

function login() {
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
  <div class="row align-items-center g-4">

    
    <div class="col-md-6 d-none d-md-block">
      <img src={image25} class="img-fluid rounded-4 shadow" alt="Watch Store Login"/>
    </div>

    
    <div class="col-md-6">
      <div class="card border-0 shadow p-4 rounded-4">
        <h3 class="fw-bold text-center mb-2">TIMECRAFT</h3>
        <p class="text-center text-muted mb-4">
          Login to access your orders, wishlist, and exclusive offers.
        </p>

        <form>
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" placeholder="Enter your email"/>
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" placeholder="Enter your password"/>
          </div>

          <div class="d-flex justify-content-between align-items-center mb-3">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="rememberMe"/>
              <label class="form-check-label" for="rememberMe">
                Remember me
              </label>
            </div>
            <a href="#" class="small text-decoration-none">Forgot Password?</a>
          </div>

          <button type="submit" class="btn btn-dark w-100 mb-3">Login</button>

          <p class="text-center small mb-0">
           <Link to="/sign" className="btn btn-danger px-4 py-2 rounded-pill">sign</Link>
          </p>
         
        </form>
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
          <li><a href="/" class="text-white-50 text-decoration-none">Home</a></li>
          <li><a href="/products" class="text-white-50 text-decoration-none">Product</a></li>
          <li><a href="/About" class="text-white-50 text-decoration-none">About Us</a></li>
          <li><a href="Offer" class="text-white-50 text-decoration-none">Offer</a></li>
          <li><a href="Contact" class="text-white-50 text-decoration-none">Contact</a></li>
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

export default login;