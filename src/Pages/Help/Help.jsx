import React from "react";
import {
  FaStethoscope,
  FaFlask,
  FaMapMarkerAlt,
  FaParking,
  FaDollarSign,
  FaShieldAlt,
  FaFileMedical,
  FaChartLine,
  FaCoffee,
  FaUserMd,
  FaGlobe,
  FaUsers,
} from "react-icons/fa";

import "./Help.css";

const HelpPage = () => {
    const faqItems = [
    { icon: <FaStethoscope />, title: "Find a Doctor" },
    { icon: <FaFlask />, title: "Diagnostics & Testing" },
    { icon: <FaMapMarkerAlt />, title: "Locations" },
    { icon: <FaParking />, title: "Parking" },
    { icon: <FaDollarSign />, title: "Billing & Finance" },
    { icon: <FaShieldAlt />, title: "Insurance" },
    { icon: <FaChartLine />, title: "MyChart" },
    { icon: <FaFileMedical />, title: "Medical Records" },
    { icon: <FaCoffee />, title: "Hospital Patient Amenities" },
    { icon: <FaUserMd />, title: "Medical Professionals" },
    { icon: <FaGlobe />, title: "International Patients" },
    { icon: <FaUsers />, title: "Ombudsman Office" },
  ];

  return (
    <>
    <section className="help-section">
      <div className="help-container">
        {/* Breadcrumb */}
        <nav className="help-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span className="current-page">Need Help?</span>
        </nav>

        {/* Title */}
        <h1 className="help-title">Need Help?</h1>

        {/* Subtitle / Description */}
        <p className="help-description">
          Have a question? We can help. Get answers fast by choosing from the options below.
        </p>
      </div>
    </section>
    

      {/* --- FAQ Section --- */}
      <section className="list-section">
        <div className="list-container">
          <h2 className="list-title">Frequently Asked Questions</h2>

          <div className="list-grid">
            {faqItems.map((item, index) => (
              <div key={index} className="list-card">
                <div className="list-icon">{item.icon}</div>
                <a href="#" className="list-link">{item.title}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
      </>
  );
};

export default HelpPage;
