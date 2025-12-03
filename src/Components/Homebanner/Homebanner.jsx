import React from "react";
import "./Homebanner.css";
import bannerImg from "../../assets/Home/click.jpg";

const HomeBanner = () => {
  return (
    <section
      className="home-banner"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="banner-overlay">
        <h1>
          We're here when you need us — for every care in the world.
        </h1>
      </div>
    </section>
  );
};

export default HomeBanner;
