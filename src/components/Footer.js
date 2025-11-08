import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer role="contentinfo">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contact Us</h3>
          <address>
            <p>123 Main Street</p>
            <p>Chicago, IL 60601</p>
            <p>Tel: (312) 0000000</p>
            <p>Email: info@littlelemon.com</p>
          </address>
        </div>
        <div className="footer-section">
          <h3>Opening Hours</h3>
          <p>Monday - Friday: 11:00 AM - 10:00 PM</p>
          <p>Saturday - Sunday: 10:00 AM - 11:00 PM</p>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Twitter page"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Little Lemon Restaurant. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
