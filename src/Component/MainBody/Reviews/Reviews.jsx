import React from "react";
import "./reviews.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/autoplay";

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      text: "Everything was great! Excellent room, cozy and comfortable; the room is clean, everything is in working order!",
      author: "Anna K.",
      rating: 5
    },
    {
      id: 2,
      text: "Everything went great! The room is clean, cozy and very comfortable. The apartment is tidy, the equipment works without any complaints.",
      author: "Michael S.",
      rating: 5
    },
    {
      id: 3,
      text: "Everything was great! The room is stylish, the decor is cozy and modern. Everything is clean and tidy.",
      author: "Olga P.",
      rating: 4
    },
    {
      id: 4,
      text: "Great place! The room is spacious, equipped with the latest technology. Everything is clean, it's nice to be there.",
      author: "David L.",
      rating: 5
    },
    {
      id: 5,
      text: "The room was great! Clean, comfortable and thoughtfully furnished. Everything was top notch.",
      author: "Sophia M.",
      rating: 4
    }
  ];

  return (
    <section className="reviews-section">
      <div className="reviews-container">
        <h2 className="reviews-title">Guest Reviews</h2>
        <div className="reviews-subtitle">What our visitors say about us</div>
        
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000 }}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          pagination={{ 
            clickable: true,
            el: '.swiper-pagination-custom',
            type: 'bullets',
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="review-card">
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`star ${i < review.rating ? 'filled' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="review-text">"{review.text}"</p>
                <div className="review-author">— {review.author}</div>
              </div>
            </SwiperSlide>
          ))}
          
          <div className="slider-controls">
            <div className="swiper-button-prev-custom">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#c8a97e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <div className="swiper-pagination-custom"></div>
            
            <div className="swiper-button-next-custom">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#c8a97e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </Swiper>
      </div>
    </section>
  );
}