 import React from "react";
import "./Searchpage.css";
import { FaSearch } from "react-icons/fa";
import { useState } from "react";

const SearchPage = () => {
     const [query, setQuery] = useState("");

     const handleKeyPress = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      e.preventDefault();
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
    }
  };

  return (
    <div className="search-page">
      <div className="breadcrumb">
        <span className="home-icon">🏠</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-text">Search Cleveland Clinic</span>
      </div>

      <h1 className="search-title">Search Cleveland Clinic</h1>

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="What can we help you find?"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}  // ✅ triggers Google search on Enter
        />
      </div>
    </div>
  );
};

export default SearchPage;
