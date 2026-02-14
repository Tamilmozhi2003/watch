import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image19 from "../assets/images/about.jpg";
import image20 from "../assets/images/watch1.jpg";
import image21 from "../assets/images/watch2.jpg";
import image22 from "../assets/images/watch3.jpg";
import image23 from "../assets/images/watch4.jpg";
function About() {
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

      <h2 className="text-center fw-bold mb-4 mt-2">About</h2>
<div class="container my-5">
  <div class="row align-items-center g-4">

   
    <div class="col-md-6"data-aos="flip-up">
      <img 
        src={image19}
        class="img-fluid rounded-4 shadow" 
        alt="Lamp Lights About"/>
    </div>

   
    <div class="col-md-6">
      <h1 class="fw-bold">Timeless Craft, Modern Style</h1>
      <p>
        Welcome to our watch store, where time meets style. 
        We bring you a carefully curated collection of premium watches designed to match every lifestyle — from everyday wear to luxury statements. Each piece reflects quality craftsmanship, modern design, and long-lasting performance.
       </p>
       <p>
      Our journey started with a simple mission: to make stylish and reliable watches accessible to everyone. We work with trusted manufacturers and skilled designers to ensure every watch meets high standards of durability and comfort.
       Whether you prefer classic elegance or bold sporty looks, you’ll find your perfect match here.
      </p>

      <Link to="/Home" class="btn btn-success">Explore Our Collection</Link>
    </div>

  </div>
</div>
<div class="container my-5">
  <h2 class="text-center fw-bold mb-4">🔥 Best Seller Watches</h2>

  <div class="row g-4">

    <div class="col-6 col-md-3" data-aos="zoom-in">
      <div class="card border-0 shadow-sm h-100 product-card">
        <img src={image20} class="card-img-top" alt="Classic Leather Watch"/>
        <div class="card-body text-center">
          <h6 class="fw-bold mb-1">Classic Leather Watch</h6>
          <small class="text-muted">Elegant brown strap</small>
          <p class="fw-bold text-dark mt-2">₹2,499</p>
          <button class="btn btn-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-3" data-aos="zoom-in">
      <div class="card border-0 shadow-sm h-100 product-card">
        <img src={image21} class="card-img-top" alt="Sport Chronograph Watch"/>
        <div class="card-body text-center">
          <h6 class="fw-bold mb-1">Sport Chronograph</h6>
          <small class="text-muted">Water resistant design</small>
          <p class="fw-bold text-dark mt-2">₹3,999</p>
          <button class="btn btn-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="col-6 col-md-3" data-aos="zoom-in">
      <div class="card border-0 shadow-sm h-100 product-card">
        <img src={image22} class="card-img-top" alt="Luxury Gold Watch"/>
        <div class="card-body text-center">
          <h6 class="fw-bold mb-1">Luxury Gold Watch</h6>
          <small class="text-muted">Premium metal finish</small>
          <p class="fw-bold text-dark mt-2">₹5,499</p>
          <button class="btn btn-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="col-6 col-md-3" data-aos="zoom-in">
      <div class="card border-0 shadow-sm h-100 product-card">
        <img src={image23} class="card-img-top" alt="Smart Fitness Watch"/>
        <div class="card-body text-center">
          <h6 class="fw-bold mb-1">Smart Fitness Watch</h6>
          <small class="text-muted">Track steps & heart rate</small>
          <p class="fw-bold text-dark mt-2">₹4,999</p>
          <button class="btn btn-dark btn-sm w-100">Add to Cart</button>
        </div>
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

export default About;