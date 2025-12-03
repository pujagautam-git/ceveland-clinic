import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaLinkedinIn, FaPinterestP, FaSnapchatGhost } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Social Icons */}
      <div className="footer-social">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaYoutube /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaPinterestP /></a>
        <a href="#"><FaSnapchatGhost /></a>
      </div>

      {/* Link Columns */}
      <div className="footer-links">
        <div className="footer-column">
          <h4>Actions</h4>
          <ul>
            <li><a href="#">Appointments & Access</a></li>
            <li><a href="#">Accepted Insurance</a></li>
            <li><a href="#">Events Calendar</a></li>
            <li><a href="#">Financial Assistance</a></li>
            <li><a href="#">Give to Cleveland Clinic</a></li>
            <li><a href="#">Pay Your Bill Online</a></li>
            <li><a href="#">Price Transparency</a></li>
            <li><a href="#">Refer a Patient</a></li>
            <li><a href="#">Phone Directory</a></li>
            <li><a href="#">Virtual Second Opinions</a></li>
            <li><a href="#">Virtual Visits</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Blog, News & Apps</h4>
          <ul>
            <li><a href="#">Consult QD</a></li>
            <li><a href="#">Health Essentials</a></li>
            <li><a href="#">Newsroom</a></li>
            <li><a href="#">MyClevelandClinic</a></li>
            <li><a href="#">MyChart</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>About Cleveland Clinic</h4>
          <ul>
            <li><a href="#">100 Years of Cleveland Clinic</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Locations</a></li>
            <li><a href="#">Quality & Patient Safety</a></li>
            <li><a href="#">Patient Experience</a></li>
            <li><a href="#">Research & Innovations</a></li>
            <li><a href="#">Community Commitment</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">For Employees</a></li>
            <li><a href="#">Resources for Medical Professionals</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Site Information & Policies</h4>
          <ul>
            <li><a href="#">Send Us Feedback</a></li>
            <li><a href="#">Site Map</a></li>
            <li><a href="#">About this Website</a></li>
            <li><a href="#">Copyright, Reprint & Licensing</a></li>
            <li><a href="#">Website Terms of Use</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Notice of Privacy Practices</a></li>
            <li><a href="#">Non-Discrimination and Availability</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>
          9500 Euclid Avenue, Cleveland, Ohio 44195 | <a href="tel:8002232273">800.223.2273</a> | © 2025 Cleveland Clinic. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
