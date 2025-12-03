import React from "react";
import { FaHeart, FaGlobe, FaDollarSign, FaAward, FaUsers,FaLightbulb } from "react-icons/fa";
import "./Patient.css";

const PatientPage = () => {
    const items = [
    {
      icon: <FaHeart className="choose-icon" />,
      title: "Patient-centered care:",
      text: (
        <>
          We don’t just care for your health conditions. We care about you. That means{" "}
          <a href="#">our providers</a> take the time to listen to what’s important to you before recommending next steps.
        </>
      ),
    },
    {
      icon: <FaAward className="choose-icon" />,
      title: "National recognition:",
      text: (
        <>
          Cleveland Clinic is recognized in the U.S. and throughout the world for its expertise and care.
        </>
      ),
    },
    {
      icon: <FaUsers className="choose-icon" />,
      title: "Collaborative providers:",
      text: (
        <>
          You’ll get care from board-certified and fellowship-trained experts who work together to create a treatment plan just for you.
          Only the highest standards ensure <a href="#">excellent outcomes</a>.
        </>
      ),
    },
    {
      icon: <FaLightbulb className="choose-icon" />,
      title: "Innovation and research:",
      text: (
        <>
          We’re focused on today — and tomorrow. Our focus on <a href="#">research</a> and offering the latest options means you can find a wide
          range of <a href="#">clinical trials</a> and other care that you can’t find elsewhere.
        </>
      ),
    },
  ];

  return (
    <>
    <div className="patient-page">
      <div className="patient-section">
        <div className="patient-left">
          <img
            src="/images/hospital-lobby.jpg"
            alt="Hospital Lobby"
          />
        </div>

        <div className="patient-right">
          <h2>Patients & Visitors</h2>
          <button className="btn-primary">Appointments</button>
          <button className="btn-outline">Visiting Our Main Campus</button>
          <p className="contact">
            Questions: <a href="tel:2164442200">216.444.2200</a>
          </p>
        </div>
      </div>

      <div className="patient-text">
        <p>
          We’re here to assist you before, during and after your visit to Cleveland Clinic.
          Find everything you need to make your time here as pleasant and comfortable as
          possible.
        </p>
      </div>
     {/* Cards Section */}
      <div className="patient-info-section">
        <div className="info-card">
          <FaHeart className="info-icon blue" />
          <h3>Patient Information</h3>
          <p>
            Important information you need to know before seeing your Cleveland Clinic
            doctor, as well as other patient resources we offer.
          </p>
          <hr />
          <ul>
            <li><a href="#">Appointment checklist</a></li>
            <li><a href="#">Admissions</a></li>
            <li><a href="#">Accessibility</a></li>
            <li><a href="#">Masking Policy</a></li>
            <li><a href="#">Preparing for surgery</a></li>
            <li><a href="#">Planning to go home</a></li>
            <li><a href="#">Request your medical records</a></li>
            <li><a href="#">View all patient resources</a></li>
          </ul>
        </div>

        <div className="info-card">
          <FaGlobe className="info-icon blue" />
          <h3>Parking, Lodging & Travel</h3>
          <p>
            No matter where you're coming from, traveling for medical care can be
            overwhelming — not to mention stressful. Let us help get you started.
          </p>
          <hr />
          <ul>
            <li><a href="#">International patients</a></li>
            <li><a href="#">Language assistance</a></li>
            <li><a href="#">Lodging</a></li>
            <li><a href="#">Parking</a></li>
            <li><a href="#">Transportation</a></li>
            <li><a href="#">Travel assistance</a></li>
            <li><a href="#">Visiting our main campus</a></li>
          </ul>
        </div>

        <div className="info-card">
          <FaDollarSign className="info-icon green" />
          <h3>Billing & Insurance</h3>
          <p>
            Manage your Cleveland Clinic account. Find billing information and
            financial assistance, plus FAQs.
          </p>
          <hr />
          <ul>
            <li><a href="#">Accepted insurance</a></li>
            <li><a href="#">Financial assistance</a></li>
            <li><a href="#">Frequently asked questions</a></li>
            <li><a href="#">Pay your bill online</a></li>
            <li><a href="#">View all billing and finance resources</a></li>
          </ul>
        </div>
      </div>
    </div>
     <section className="why-choose-section">
      <h2 className="choose-title">Why Choose Cleveland Clinic?</h2>
      <div className="choose-container">
        {items.map((item, index) => (
          <div key={index} className="choose-card">
            <div className="choose-icon-box">{item.icon}</div>
            <h3 className="choose-subtitle">{item.title}</h3>
            <p className="choose-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );

};

export default PatientPage;
