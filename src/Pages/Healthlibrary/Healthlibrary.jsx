import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Healthlibrary.css";
import ProviderPage from "../../Components/Providerpage/Providerpage";
import { FaSearch, FaHeartbeat, FaPills, FaStethoscope, FaClipboardList, FaMicroscope, FaThermometerHalf } from "react-icons/fa";
import { GiStomach } from "react-icons/gi";

const HealthLibrary = () => {
  const [query, setQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const categories = [
    { icon: <GiStomach />, title: "Body Systems & Organs" },
    { icon: <FaHeartbeat />, title: "Diseases & Conditions" },
    { icon: <FaStethoscope />, title: "Medical Treatments" },
    { icon: <FaClipboardList />, title: "Procedures" },
    { icon: <FaPills />, title: "Drugs, Devices & Supplements" },
    { icon: <FaMicroscope />, title: "Diagnostics & Testing" },
    { icon: <FaThermometerHalf />, title: "Symptoms" },
  ];

  // 🩺 Featured Topics
  const featuredTopics = [
    {
      image: "https://www.cdc.gov/images/default-source/default-album/immunesystem.jpg",
      category: "Body",
      name: "Immune System",
      description:
        "Your immune system is a network of organs, white blood cells, proteins and chemicals that work together to protect you from germs that can harm you.",
    },
    {
      image: "https://www.cdc.gov/images/default-source/default-album/cough.jpg",
      category: "Symptoms",
      name: "Cough",
      description:
        "Cough is a reflex that clears your airways. Common causes include allergies, asthma, infections, and acid reflux.",
    },
    {
      image: "https://www.cdc.gov/images/default-source/default-album/sorethroat.jpg",
      category: "Diseases",
      name: "Sore Throat (Pharyngitis)",
      description:
        "A sore throat is a scratchy or burning feeling in your throat, often caused by viral infections like cold or flu.",
    },
    {
      image: "https://www.cdc.gov/images/default-source/default-album/stomach-pain.jpg",
      category: "Symptoms",
      name: "Stomach Pain",
      description:
        "Stomach pain can be caused by gas, indigestion, infection, or underlying digestive issues.",
    },
  ];

  // 🔍 Filter logic
  const filteredTopics = featuredTopics.filter((topic) => {
    const matchesQuery = topic.name.toLowerCase().includes(query.toLowerCase());
    const matchesLetter = selectedLetter
      ? topic.name[0].toUpperCase() === selectedLetter
      : true;
    return matchesQuery && matchesLetter;
  });

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter);
    setQuery(""); // clear text search
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedLetter(""); // clear alphabet filter
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedLetter("");
  };

  return (
    <>
      <div className="health-section">
        <div className="health-container">
          {/* Breadcrumb */}
          <nav className="health-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Health Library</span>
          </nav>

          {/* Title */}
          <h1 className="health-title">Health Library</h1>
          <div className="health-line"></div>

          <p className="health-description">
            Find answers to your health questions from experts you can trust.
            It's like having a friend who's a doctor — but here for you 24/7.
          </p>

          {/* Search */}
          <div className="health-search">
            <h3 className="health-search-title">Search our topics</h3>
            <form onSubmit={handleSearch} className="health-search-form">
              <div className="health-input-container">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder='Ex: “Heart Pain”'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">Search</button>
              </div>
            </form>
          </div>

          {/* Alphabet Filter */}
          <div className="health-alphabet-section">
            <span className="alphabet-label">Search by First Letter</span>
            <div className="alphabet-list">
              {alphabet.map((letter) => (
                <button
                  key={letter}
                  className={`alphabet-btn ${
                    selectedLetter === letter ? "active" : ""
                  }`}
                  onClick={() => handleLetterClick(letter)}
                >
                  {letter}
                </button>
              ))}
              <button
                className="alphabet-btn"
                onClick={() => handleLetterClick("#")}
              >
                #
              </button>
            </div>
          </div>

          <hr className="alphabet-divider" />

          {/* Topics */}
          <div className="topics-layout">
            <div className="topics-left">
              <h3>Search our topics</h3>
              <form onSubmit={handleSearch} className="sidebar-search">
                <div className="health-input-container">
                  <FaSearch className="search-icon" />
                  <input
                    type="text"
                    placeholder='Ex: “Heart Pain”'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </form>

              <div className="filter-sort">
                <h4>Filter & Sort</h4>
                <div className="filter-group">
                  <label>Sort By</label>
                  <select>
                    <option>Alphabetical</option>
                    <option>Most Viewed</option>
                    <option>Recently Added</option>
                  </select>
                </div>

                <button className="clear-filters-btn" type="button" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Filtered Results */}
            <div className="topics-right">
              <h2 className="featured-title">Featured Topics</h2>

              <div className="featured-list">
                {filteredTopics.length > 0 ? (
                 filteredTopics.map((topic, index) => (
  <div className="featured-item" key={index}>
    <img src={topic.image} alt={topic.name} />

    <div className="featured-info">
      <div className="featured-header">
        <span className="featured-category">{topic.category}</span>

        {/* 🩺 Provider button that links to provider page */}
        <Link to="/providers" className="provider-btn">
          Provider
        </Link>
      </div>

      <h3 className="featured-name">{topic.name}</h3>
      <p>{topic.description}</p>
    </div>
  </div>
                  ))
                ) : (
                  <p className="no-results">No results found.</p>
                )}
              </div>
            </div>
            </div>
          
       

      {/* Category Section */}
      <section className="library-section">
        <h2 className="library-title">Search Health Library Categories</h2>

        <div className="library-grid">
          {categories.map((item, index) => (
            <div className="library-card" key={index}>
              <div className="library-icon">{item.icon}</div>
              <a href="#" className="library-link">
                {item.title}
              </a>
            </div>
          ))}
        </div>
      </section>
      </div>
      </div>
    </>
  );
  
};
export default HealthLibrary;
