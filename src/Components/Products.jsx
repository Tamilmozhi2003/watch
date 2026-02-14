import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image8 from "../assets/images/p1.jpg";
import image9 from "../assets/images/p2.jpg";
import image10 from "../assets/images/p3.jpg";
import image11 from "../assets/images/p4.jpg";
import image12 from "../assets/images/p5.jpg";
import image13 from "../assets/images/p6.jpg";
import image14 from "../assets/images/p7.jpg";
import image15 from "../assets/images/p8.jpg";
import image16 from "../assets/images/p9.jpg";
import image17 from "../assets/images/p10.jpg";
import image18 from "../assets/images/p11.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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

      <div class="container my-5 text-center">
       
  <h2 class="fw-bold mb-4">Shop By Category</h2>

  <div class="row g-4 justify-content-center">

    <div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
      <img src={image14} class="category-img"/>
      <h6 class="mt-2">⌚ Men's Watches</h6>
      <small class="text-muted">Classic & sporty styles</small>
    </div>

    <div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
      <img src={image15} class="category-img"/>
      <h6 class="mt-2">⌚ Women's Watches</h6>
      <small class="text-muted">Elegant & trendy designs</small>
    </div>

    <div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
      <img src={image16} class="category-img"/>
      <h6 class="mt-2">⌚ Smart Watches</h6>
      <small class="text-muted">Fitness & notifications</small>
    </div>

    <div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
      <img src={image17} class="category-img"/>
      <h6 class="mt-2">⌚ Luxury Watches</h6>
      <small class="text-muted">Premium collections</small>
    </div>

    <div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
      <img src={image18} class="category-img"/>
      <h6 class="mt-2">⌚ Accessories</h6>
      <small class="text-muted">Straps & watch boxes</small>
    </div>

  </div>
</div>

<div class="container py-5">
  <h3 class="text-center fw-bold mb-4">Our Watch Collection</h3>

  <div class="row g-4">

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image8} />
        <div class="product-overlay">
          <div class="product-title">Royal Steel Chronograph</div>
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image9} />
        <div class="product-overlay">
          <div class="product-title">OceanMaster Diver Pro</div>
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image10} />
        <div class="product-overlay">
          <div class="product-title">Urban Slim Quartz Watch</div>
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image11} />
        <div class="product-overlay">
          <div class="product-title">Classic Leather Automatic</div>
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image12} />
        <div class="product-overlay">
          <div class="product-title">Digital Sport X1 Watch</div>
        </div>
        <div class="arrow-btn">↗</div>
      </div>
    </div>

    <div class="col-md-6 col-lg-4" data-aos="flip-right">
      <div class="product-card">
        <img src={image13} />
        <div class="product-overlay">
          <div class="product-title">Heritage Gold Classic</div>
        </div>
        <div class="arrow-btn">↗</div>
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

export default product;