import React, { useState } from "react";
import "./Homefaq.css";
import { FaChevronDown } from "react-icons/fa";

const HomeFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { title: "Join Our Nursing Team", content: "Learn about our nursing opportunities and apply online." },
    { title: "Careers", content: "Explore current job openings and grow your career with us." },
    { title: "Refer a Patient", content: "Easily refer your patients to our specialists and track progress." },
    { title: "ConsultQD", content: "Access medical news, case studies, and expert insights." },
    { title: "Education", content: "Find continuing education opportunities and training programs." },
    { title: "Research", content: "Discover our ongoing clinical trials and research initiatives." },
    { title: "View All Resources for Providers", content: "Access all available tools and resources for providers." },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-title">For Providers</h2>
        <p className="faq-subtitle">
          Explore a curated collection of helpful resources and tools for medical professionals
        </p>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.title}</span>
                <FaChevronDown
                  className={`faq-icon ${activeIndex === index ? "rotate" : ""}`}
                />
              </button>
              <div
                className={`faq-answer ${activeIndex === index ? "open" : ""}`}
              >
                <p>{faq.content}</p>
              </div>
              <hr />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
