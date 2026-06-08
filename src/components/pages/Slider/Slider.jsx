import React from "react";
import Container from "../../Layouts/Container/Container.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import pic1 from "../../../assets/pic1.jpg";
import pic2 from "../../../assets/pic2.jpg";
import pic3 from "../../../assets/pic3.jpg";
import pic4 from "../../../assets/pic4.jpg";
import pic5 from "../../../assets/pic5.jpg";

const Slider = () => {
  const slides = [
    { image: pic1 },
    { image: pic2 },
    { image: pic3 },
    { image: pic4 },
    { image: pic5 },
  ];

  return (
    <div className="bg-[#f2f5fb] py-4">
      <Container>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop={true}
          className="h-[500px] rounded-lg overflow-hidden"
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <img
                src={slide.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default Slider;
