import React from "react";
import "./Swiper.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CareNearYou = () => {
  const locations = [
    {
      id: 1,
      img: "/images/ohio.jpg",
      title: "Cleveland Clinic Locations in Ohio",
    },
    {
      id: 2,
      img: "/images/florida.jpg",
      title: "Cleveland Clinic Locations in Florida",
    },
    {
      id: 3,
      img: "/images/abudhabi.jpg",
      title: "Cleveland Clinic Abu Dhabi",
    },
    {
      id: 4,
      img: "/images/canada.jpg",
      title: "Cleveland Clinic Canada",
    },
    {
      id: 5,
      img: "/images/london.jpg",
      title: "Cleveland Clinic London",
    },
    {
      id: 6,
      img: "/images/lasvegas.jpg",
      title: "Cleveland Clinic Las Vegas",
    },
    {
      id: 7,
      img: "/images/texas.jpg",
      title: "Cleveland Clinic Texas",
    },
  ];

  return (
    <section className="care-section">
      <h2 className="care-title">Cleveland Clinic Care Near You</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={4}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          1024: { slidesPerView: 4 },
          768: { slidesPerView: 2 },
          480: { slidesPerView: 1 },
        }}
        className="care-slider"
      >
        {locations.map((loc) => (
          <SwiperSlide key={loc.id}>
            <div className="care-card">
              <img src={loc.img} alt={loc.title} className="care-image" />
              <h3 className="care-name">{loc.title}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default CareNearYou;
