import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { FaSearch, FaExclamationCircle } from "react-icons/fa";

const Navbar = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleOpenPopup = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <header className="navbar">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="updates" onClick={handleOpenPopup}>
            <FaExclamationCircle className="icon" />
            <span>Important Updates</span>
          </div>

          <div className="top-links">
            <span className="phone">800.223.2273</span>
            <a href="#">MyChart</a>
            <a href="/help">Need Help?</a>
            <a href="#">100 Years of Cleveland Clinic</a>
            <a href="#">Giving</a>
            <a href="#">Careers</a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="main-navbar">
          <div className="logo">
            <div className="logo-box">
              <div className="blue-box"></div>
              <div className="green-box"></div>
            </div>
            <a href="/" className="title-link">
              <h1>Cleveland Clinic</h1>
            </a>
          </div>

          <nav className="nav-links">
            <a href="/provider">Find a Provider</a>
            <a href="#">Locations & Directions</a>
            <a href="#">Institutes & Departments</a>
            <a href="/patient">Patients & Visitors</a>
            <a href="/healthlibrary">Health Library</a>
            <a href="#">Appointments</a>
          </nav>

          <Link to= "/search" className="search-box">
            <FaSearch className="search-icon" />
          <span>SEARCH</span>
          </Link>
        </div>
      </header>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay" onClick={handleClosePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-popup" onClick={handleClosePopup}>
              ×
            </button>
            <h2>🚨 Important Notice</h2>
            <p>
              Due to high patient volume, appointment scheduling may take longer than usual.
              Please check your email or SMS for updates on your appointment.
            </p>
            <p>
              For emergencies, contact 800.223.2273 or visit the nearest emergency department.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
