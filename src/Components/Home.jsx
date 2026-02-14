import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/home.jpg";
import image2 from "../assets/images/img1.jpg";
import image3 from "../assets/images/img2.jpg";
import image4 from "../assets/images/img3.jpg";
import image5 from "../assets/images/img4.jpg";
import image6 from "../assets/images/img5.jpg";
import image7 from "../assets/images/img6.jpg";


import CountUp from "react-countup";
function Home() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: '  #b1691c' }}
      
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

       <section
        className="position-relative d-flex align-items-center text-white"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
        }}
      >
          
      

      <section class="hero-section py-5">
  <div class="container">
    <div class="row align-items-center">

      
      <div class="col-md-6 mb-4 mb-md-0">
        <small className="text-white fw-bold ">⌚ Premium Timepieces Collection</small>
        <h1 className="fw-bold mt-3">Luxury Watches Store</h1>
        <p className="text-white mt-3">
          Discover premium watches crafted with precision, style, and elegance. Perfect for every occasion.
        </p>

        <div className="d-flex gap-3 mt-4 flex-wrap">
          
          <Link to="/products" className="btn btn-dark px-4 py-2 rounded-pill">Explore Collection →</Link>
          <a href="#" className="text-white fw-semibold text-dark mt-2">View All Watches</a>
        </div>
      </div>

      
      <div className="col-md-6 text-center position-relative">
        <div className="image-circle mx-auto">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
               className="img-fluid rounded-circle main-img" alt="Watch"/>
        </div>

        
        <div className="badge-box badge-top">
          ⭐ Premium Quality
        </div>

        <div className="badge-box badge-bottom">
          🚚 Free Delivery
        </div>
      </div>

    </div>
  </div>
  </section>
</section>

<div class="container py-5">
  <div class="row align-items-center g-4">

    <div class="col-md-6" data-aos="fade-right">
      <img src={image2} alt="Watch" class="img-fluid rounded-circle shadow" />
    </div>

    
    <div class="col-md-6" data-aos="fade-left">
      <h2 class="fw-bold mb-3">Royal Steel Chronograph</h2>
      <p class="text-muted mb-3">
        Experience precision and luxury with our Royal Steel Chronograph. 
        Crafted with premium materials, this watch blends timeless design 
        with modern performance for everyday elegance.
      </p>

      <ul class="list-unstyled mb-2">
        <li>⌚ Stainless steel body</li>
        <li>💧 Water resistant</li>
        <li>✨ Scratch-resistant glass</li>
        <li>🔋 Long-lasting battery</li>
      </ul>

      <Link to="/Products" className="btn btn-success">
              Explore
            </Link>
    </div>

  </div>
</div>
<div class="container my-5">
  <div class="watch-section">

    <div class="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
      <div>
        <h2 className="text-justify">Our Collection</h2>
        <h2 class="fw-bold  text-white">Explore Our <span class="text-white">Watch Store</span></h2>
      </div>
      <button class="watch-btn mt-3 mt-md-0">View All Watches →</button>
    </div>

    <div class="row g-4">

     
      <div class="col-12 col-md-4">
        <div class="watch-card position-relative">
          <h5 class="fw-bold">Luxury Watches</h5>
          <p class="small">Premium design with leather straps & steel body.</p>
          <img src={image5} alt="watch"/>
          <div class="icon-btn">↗</div>
        </div>
      </div>

      
      <div class="col-12 col-md-4">
        <div class="watch-card position-relative">
          <h5 class="fw-bold">Smart Watches</h5>
          <p class="small">Track fitness, calls & notifications daily.</p>
          <img src={image6} alt="watch"/>
          <div class="icon-btn">↗</div>
        </div>
      </div>

      <div class="col-12 col-md-4">
        <div class="watch-card position-relative">
          <h5 class="fw-bold">Classic Watches</h5>
          <p class="small">Timeless design for everyday elegance.</p>
          <img src={image3} alt="watch"/>
          <div class="icon-btn">↗</div>
        </div>
      </div>

    </div>

  </div>
</div>

<div class="container why-section">
  <div class="row align-items-center g-4">

    <div class="col-lg-6">
      <div class="why-img">
        <img src={image4} alt="watch"/>
        
        
      </div>
    </div>


    <div class="col-lg-6">
      <h2 class="text-blue">Why Choose Us</h2>
      <h2 class="fw-bold mb-4">Why Choose Our <span class="text-warning">Watch Store</span></h2>

      <div class="feature-box">
        <div class="feature-icon"><i class="bi bi-cash-coin"></i></div>
        <div>
          <h6 class="fw-bold">Affordable Price</h6>
          <p class="small mb-0">Premium watches at budget-friendly prices with exciting offers.</p>
        </div>
      </div>

      <div class="feature-box">
        <div class="feature-icon"><i class="bi bi-people"></i></div>
        <div>
          <h6 class="fw-bold">Professional Support</h6>
          <p class="small mb-0">Our experts help you choose the perfect watch for any occasion.</p>
        </div>
      </div>

      <div class="feature-box">
        <div class="feature-icon"><i class="bi bi-clock-history"></i></div>
        <div>
          <h6 class="fw-bold">10+ Years Experience</h6>
          <p class="small mb-0">Trusted watch sellers with years of customer satisfaction.</p>
        </div>
      </div>

      <div class="feature-box">
        <div class="feature-icon"><i class="bi bi-award"></i></div>
        <div>
          <h6 class="fw-bold">Award Winning Store</h6>
          <p class="small mb-0">Recognized for quality products and excellent service.</p>
        </div>
      </div>

      <Link to="/Offers" class="quote-btn mt-3">Get Best Deals →</Link>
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
        <li><Link to="/products" className="text-white-50 text-decoration-none">Product</Link></li>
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

export default Home;