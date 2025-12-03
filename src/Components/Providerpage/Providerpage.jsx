import React from "react";
import "./ProviderPage.css";

const ProviderPage = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr.Rupesh yadav, MD",
      rating: "5.0 of 5 stars",
      reviews: "33 ratings, 4 reviews",
      specialties: ["Pediatric Allergy and Immunology"],
      locations: [
        {
          name: "Akron General Health Center",
          address: "676 South Broadway Street, Akron, OH 44311",
          phone: "330.344.2462",
        },
        {
          name: "Cleveland Clinic Children's Outpatient Center",
          address: "8950 Euclid Avenue, Cleveland, OH 44106",
          phone: "216.444.8950",
        },
      ],
      image: "https://via.placeholder.com/100x100", // replace with your image
    },
    {
      id: 2,
      name: "William sapkota, MD",
      specialties: ["Pediatric Immunology", "Pediatric Allergy and Immunology"],
      locations: [
        {
          name: "Cleveland Clinic Children's Outpatient Center",
          address: "8950 Euclid Avenue, Cleveland, OH 44106",
          phone: "216.444.8950",
        },
        {
          name: "Hillcrest Medical Office Building II",
          address: "6801 Mayfield Road, Mayfield Hts, OH 44124",
          phone: "440.312.4500",
        },
      ],
      image: "https://via.placeholder.com/100x100", // replace with your image
    },
     {
      id: 3,
      name: "Rahul sharma, MD",
      specialties: ["Neurology"],
      locations: [
        {
          name: "Cleveland Clinic Children's Outpatient Center",
          address: "8950 Euclid Avenue, Cleveland, OH 44106",
          phone: "216.444.8950",
        },
        {
          name: "Hillcrest Medical Office Building II",
          address: "6801 Mayfield Road, Mayfield Hts, OH 44124",
          phone: "440.312.4500",
        },
      ],
      image: "https://via.placeholder.com/100x100", // replace with your image
    },
  ];

  return (
    <div className="provider-container">
      {doctors.map((doc) => (
        <div className="provider-card" key={doc.id}>
          <div className="provider-left">
            <img src={doc.image} alt={doc.name} className="provider-image" />
            <div className="provider-info">
              <h2 className="provider-name">{doc.name}</h2>
              <span className="online-booking">Online booking</span>
              <div className="provider-rating">{doc.rating} • {doc.reviews}</div>
              <h4>Specialties</h4>
              <ul>
                {doc.specialties.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
              <h4>Practice Locations</h4>
              {doc.locations.map((loc, i) => (
                <div key={i} className="provider-location">
                  <strong>{loc.name}</strong><br />
                  <span>{loc.address}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="provider-right">
            <button className="appointment-btn">Request Appointment</button>
            {doc.locations.map((loc, i) => (
              <div key={i} className="provider-phone">
                <span>{loc.phone}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProviderPage;
