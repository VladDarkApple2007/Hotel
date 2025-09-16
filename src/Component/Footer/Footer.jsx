import React from "react";
import "./footer.css";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-map">
          <iframe
            className="footer-iframe"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2541.170015374558!2d30.537522751441152!3d50.43793379284036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4cf077d8ee3a3%3A0x18ac4cd94df4fb34!2z0JrQu9C-0LLRgdGM0LrQuNC5INGD0LfQstGW0LcsIDE0LzI0LCDQmtC40ZfQsiwgMDIwMDA!5e0!3m2!1suk!2sua!4v1707159611304!5m2!1suk!2sua"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </div>

        <div className="footer-content">
          <div className="footer-logo">
            <h3>Valentina Guest House</h3>
            <p>Your cozy retreat in Abkhazia</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              
              <Link to={"/"}><li>HOME</li></Link>
              <Link to={"/room"}><li>ROOMS AND PRICES</li></Link>
              <Link to={"/article"}><li>ARTICLES</li></Link>
              <Link to={"/information"}><li>INFORMATION</li></Link>
              <Link to={"/full-board"}><li>FULL BOARD</li> </Link>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Address line, Abkhazia</span>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>+123 456 7890</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>info@valentina.com</span>
            </div>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Valentina Guest House. All rights reserved.</p>
      </div>
    </footer>
  );
}