import React from "react";
import "./SLiderInform.css";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

import Random from "./../../img/childrenOne.png";

export default function SLiderInform({ children, id }) {
  console.log("id", id);
  return (
    <div className="galerry">
      <div className="galerry-wrapper">
        <Swiper
          modules={[Navigation]}
          spaceBetween={50}
          slidesPerView={4}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
        >
          {children[id - 1]?.gallery.map((photo) => (
            <SwiperSlide key={photo.id}>
              <img src={photo.url} alt={photo.alt} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
