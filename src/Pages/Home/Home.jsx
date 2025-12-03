import React from "react";
import "./Home.css";
import Swiper from "../../Components/Swiper/Swiper";
import Homefaq from "../../Components/Homefaq/Homefaq";
import { FaUserDoctor } from "react-icons/fa6";
import { FaUserMd, FaMapMarkedAlt, FaCalendarCheck } from "react-icons/fa";
import { FaRegHeart, FaAward, FaUsers, FaLightbulb } from "react-icons/fa";
import HomeBanner from "../../Components/Homebanner/Homebanner";

const Home = () => {
 
  return (
    <>
    <HomeBanner/>
    <section className="quicklinks-section">
      <div className="quicklink-card">
        <div className="quicklink-icon doctor">
          <FaUserDoctor/>
        </div>
        <div className="quicklink-content">
          <h3>Our Providers</h3>
          <p>Search by name, specialty, location and more.</p>
          <button>Find a Provider</button>
        </div>
      </div>

      <div className="quicklink-card">
        <div className="quicklink-icon map">
          <FaMapMarkedAlt />
        </div>
        <div className="quicklink-content">
          <h3>Locations & Directions</h3>
          <p>Find any of our 300+ locations.</p>
          <button>Get directions</button>
        </div>
      </div>

      <div className="quicklink-card">
        <div className="quicklink-icon calendar">
          <FaCalendarCheck />
        </div>
        <div className="quicklink-content">
          <h3>Appointments</h3>
          <p>Get the in person or virtual care you need.</p>
          <button>Schedule now</button>
        </div>
      </div>
    </section>
      <section className="health-library-section">
      <div className="health-library-container">
        {/* Left side */}
        <div className="health-library-left">
          <div className="library-logo">
            <span className="library-icon">🏥</span>
            <h2>Health Library</h2>
          </div>
        </div>

        {/* Right side */}
        <div className="health-library-right">
          <ul>
            <li><a href="/healthLibrary">Body Systems & Organs</a></li>
            <li><a href="/healthLibrary">Diseases & Conditions</a></li>
            <li><a href="/healthLibrary">Treatments</a></li>
            <li><a href="/healthLibrary">Procedures</a></li>
            <li><a href="/healthLibrary">Drugs, Devices & Supplements</a></li>
            <li><a href="/healthLibrary">Diagnostics & Testing</a></li>
            <li><a href="/healthLibrary">Symptoms</a></li>
          </ul>
        </div>
      </div>
    </section>
     <section className="info-cards-section">
      <div className="info-cards-container">

        {/* Card 1 */}
        <div className="info-card">
          <div className="info-icon blue">✔</div>
          <h3>Get Care</h3>
          <p>
            Getting an appointment at Cleveland Clinic is easy. Schedule using any of these convenient options.
          </p>
          <hr />
          <ul>
            <li><a href="#">866.320.4573</a></li>
            <li><a href="#">Appointment request form</a></li>
            <li><a href="#">Virtual visits</a></li>
            <li><a href="#">Express Care and Urgent Care</a></li>
            <li><a href="#">Virtual second opinions</a></li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="info-card">
          <div className="info-icon blue">❤</div>
          <h3>Live Healthier</h3>
          <p>
            Find health and wellness information to help you and your family live a bit healthier each day.
          </p>
          <hr />
          <ul>
            <li><a href="#">Health news and trends</a></li>
            <li><a href="#">Sign up for our newsletter</a></li>
            <li><a href="#">Tune in to our podcast</a></li>
            <li><a href="#">Nutrition and healthy eating</a></li>
            <li><a href="#">Exercise & Fitness</a></li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="info-card">
          <div className="info-icon green">?</div>
          <h3>Need Help?</h3>
          <p>
            Have a question? We want to make it easy to find what you're looking for. Get answers online fast.
          </p>
          <hr />
          <ul>
            <li><a href="#">216.444.2200</a></li>
            <li><a href="#">Visiting our main campus</a></li>
            <li><a href="#">Pay your bill online</a></li>
            <li><a href="#">MyChart</a></li>
            <li><a href="#">Request your medical records</a></li>
          </ul>
        </div>

      </div>
    </section>
     <section className="why-choose-section">
      <h2 className="why-title">Why Choose Cleveland Clinic?</h2>

      <div className="why-grid">
        <div className="why-card">
          <div className="why-icon">
            <FaRegHeart />
          </div>
          <h3>Patient-centered care:</h3>
          <p>
            We don’t just care for your health conditions. We care about you.
            That means <a href="#">our providers</a> take the time to listen to
            what’s important to you before recommending next steps.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <FaAward />
          </div>
          <h3>National recognition:</h3>
          <p>
            Cleveland Clinic is recognized in the U.S. and throughout the world
            for its expertise and care.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <FaUsers />
          </div>
          <h3>Collaborative providers:</h3>
          <p>
            You’ll get care from board-certified and fellowship-trained experts
            who work together to create a treatment plan just for you. Only the
            highest standards ensure{" "}
            <a href="#">excellent outcomes</a>.
          </p>
        </div>

        <div className="why-card">
          <div className="why-icon">
            <FaLightbulb />
          </div>
          <h3>Innovation and research:</h3>
          <p>
            We’re focused on today — and tomorrow. Our focus on{" "}
            <a href="#">research</a> and offering the latest options means you
            can find a wide range of <a href="#">clinical trials</a> and other
            care that you can’t find elsewhere.
          </p>
        </div>
      </div>
    </section>
      <Swiper/>
      <Homefaq/>
    </>
  );
};

export default Home;
