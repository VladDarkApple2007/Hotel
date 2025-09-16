import React, { useState } from 'react';
import './navbar.css';
import TopNavbar from '../TopNavbar/TopNavbar';
import LogoNavbar from '../../img/LogoNavbar.png';
import { FaTelegram, FaViber, FaFacebookF, FaVk, FaInstagram, FaBars, FaTimes } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <TopNavbar />
      <nav className="navbar_container">
        <div className="logo_navbar">
          <Link to="/">
            <img src={LogoNavbar} alt="Valentina Guest House Logo" />
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className={`navbar_navbar ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
          <ul className="ul_navbar">
            <li>
              <NavLink to="/" end className="nav-link">
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink to="/room" end className="nav-link">
                ROOMS AND PRICES
              </NavLink>
            </li>
            <li>
              <NavLink to="/article" end className="nav-link">
                ARTICLES
              </NavLink>
            </li>
            <li>
              <NavLink to="/information" end className="nav-link">
                INFORMATION
              </NavLink>
            </li>
            <li>
              <NavLink to="/full-board" end className="nav-link">
                FULL BOARD
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="social_navbar">
          <a href="#" className="social_icon" aria-label="Telegram">
            <FaTelegram />
          </a>
          <a href="#" className="social_icon" aria-label="Viber">
            <FaViber />
          </a>
          <a href="#" className="social_icon" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="#" className="social_icon" aria-label="VK">
            <FaVk />
          </a>
          <a href="#" className="social_icon" aria-label="Instagram">
            <FaInstagram />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
    </>
  );
}