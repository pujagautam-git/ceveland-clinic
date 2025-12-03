import React, {useState} from "react";
import "./Provider.css";

const Provider = () => {
     const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchTerm);
    // later you can call API or filter data here
  };

  return (
    <>
    <div className="provider-section">
      <div className="provider-container">
        <nav className="provider-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span>Find a Provider</span>
        </nav>

        <h1 className="provider-title">Find a Provider</h1>

        <p className="provider-description">
          Need a primary care doctor or a specialist? Our Find a Provider tool
          makes it easy to search Cleveland Clinic’s trusted network. Filter by
          name, specialty or location — and use ratings and reviews to connect
          with the provider who’s right for you.
        </p>

         {/* Search Section */}
        <div className="provider-search-section">
          <form onSubmit={handleSearch} className="provider-search-form">
            <label className="provider-search-label">
              Search by condition, specialty or provider name
            </label>
            <div className="provider-search-box">
              <input
                type="text"
                placeholder="Enter a Condition, Specialty, Provider Name or Practice Location"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">Search</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div className="ratings-section">
      <div className="ratings-container">
        {/* Left Side */}
        <div className="ratings-left">
          <h2 className="ratings-title">
            Physician Ratings at <br /> Cleveland Clinic
          </h2>
          <div className="ratings-line"></div>
          <p className="ratings-text">
            Choosing the right doctor can be difficult. How do you know that you
            can believe the ratings you see online? Cleveland Clinic is
            committed to helping you find the right physician for you with
            ratings you can trust.
          </p>
          <button className="ratings-btn">Learn More</button>
        </div>

        {/* Right Side */}
        <div className="ratings-right">
          <img src={""} alt="Physician Ratings" />
        </div>
      </div>
    </div>
    </>
  );
};

export default Provider;
