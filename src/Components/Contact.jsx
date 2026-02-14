import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image24 from "../assets/images/cont.jpg";
function Contact() {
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
      <h2 className="mt-2">Contact</h2>
      <p className="fw-bold">We’re just a message away! If you have any questions about our timepieces, need help with your order, or want recommendations, our support team is always happy to assist you..</p>
     
<div className=" mt-3 mb-3 ">
      <img src={image24} className="d-block w-100" alt="watch"/>
    </div>

<div className="container my-5">
  <div className="row align-items-center g-4">

    {/* Left: Get in Touch */}
    <div className="col-12 col-md-6">
      <h2 className="fw-bold mb-3">Get in Touch 💬</h2>
      <p className="text-muted mb-3">
          Have questions about our watches, orders, or delivery?  
        We’re here to help you anytime. Reach out to us and our support team will respond quickly.
      </p>

      <ul className="list-unstyled">
        <li className="mb-2">📍 <strong>Address:</strong> Chennai, India</li>
        <li className="mb-2">📞 <strong>Phone:</strong> +91 76887 48528</li>
        <li className="mb-2">✉️ <strong>Email:</strong> support@yourwatchstore.com.com</li>
        <li className="mb-2">⏰ <strong>Hours:</strong> Mon – Sat, 10 AM – 7 PM</li>
      </ul>

      <p className="small text-muted">
        Follow us on Instagram for new launches.
      </p>
    </div>

    {/* Right: Contact Form */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Send Us a Message</h5>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message..." required></textarea>
          </div>

          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Submit Message
          </button>
        </form>
      </div>
    </div>

  </div>
</div>
<a
  href="https://wa.me/9952646012"
  target="_blank"
  rel="noopener noreferrer"
>
  Chat on WhatsApp
</a>
<div className="row mt-5">
          <div className="col-12">
            <div className="ratio ratio-16x9 shadow-sm rounded">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.020567392582!2d-122.41941538468158!3d37.77492967975945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c2c99e1ff%3A0x9c47f5f59c3b3e36!2sBeauty%20Salon!5e0!3m2!1sen!2sus!4v1700000000000"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="eager"
                title="Google Map"
              ></iframe>
            </div>
          </div>
          </div>
          <br></br>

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
    <li><Link to="/Products" className="text-white-50 text-decoration-none">Products</Link></li>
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

export default Contact;