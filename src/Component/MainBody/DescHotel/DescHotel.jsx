import React from "react";
import "./descHotel.css";
import Women from "../../../img/Women.png";

export default function DescHotel() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h2 className="desc-title">GUEST HOUSE "Valentina" <span>Abkhazia</span></h2>
        <div className="desc-block">
          <div className="desc-img-container">
            <img src={Women} alt="Host Valentina" className="desc-block__img" />
          </div>
          <div className="desc-content">
            <p className="desc-block__text">
              Dear guests, The safety and comfort of guests and staff is our top
              priority.
            </p>
            <div className="desc-highlight">
              <p>
                We are monitoring 24/7 what the Ministry of Health of the Russian
                Federation, the Federal Service for Surveillance on Consumer
                Rights Protection and the World Health Organization are reporting
                on the spread of a new type of coronavirus (COVID-19) and we
                strictly follow the recommendations of these organizations and
                local health authorities.
              </p>
            </div>
            <div className="desc-highlight">
              <p>
                Our hearts go out to everyone affected by this disaster and we
                have the utmost respect for the doctors, communities and
                governments who are directly involved in combating the spread of
                the coronavirus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}