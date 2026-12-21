import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <h2>
              Perfect <span>Recare</span>
            </h2>
            <p>
              Reliable appliance repair and maintenance services.
              Helping keep your home appliances running smoothly.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#brands">Brands We Support</a>
            <a href="#booking">Book a Service</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Information</h3>

            <a href="tel:+918099048296">
              <Phone size={17} />
              +91 80990 84296
            </a>

            <a href="mailto:perfectrecareservices@gmail.com">
              <Mail size={17} />
              perfectrecareservices@gmail.com
            </a>

            <div className="footer-address">
              <MapPin size={17} />
              <span>
                Shop No. 03, Ganesh Nagar Colony, Jalpally,
                Airport Road, Hyderabad
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Perfect Recare Services.
            All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}