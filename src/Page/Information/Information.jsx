import React from "react";
import {
  FaWifi,
  FaCar,
  FaShieldAlt,
  FaUmbrellaBeach,
  FaConciergeBell,
  FaStar,
} from "react-icons/fa";
import "./information.css";
import SLiderInform from "../../Component/SLiderInform/SLiderInform";
import CafePhoto from "../../Component/CafePhoto/CafePhoto";
import PoolPhoto from "../../Component/PoolPhoto/PoolPhoto";
import ChildrenPhoto from "../../Component/ChildrenPhoto/ChildrenPhoto";

export default function Information() {
  const points = [
    {
      id: 1,
      title: "Facilities",
      text: "Check-in 24 hours - Booking system through the operator or through our website - Free parking for those traveling by car - Free WI-FI on site",
      icon: <FaWifi />,
    },
    {
      id: 2,
      title: "Advantages",
      text: "Security and confidentiality - High-quality service and high level of comfort - Location in a quiet area of Abkhazia, 100 steps from the sea - Individual approach to each guest",
      icon: <FaStar />,
    },
    {
      id: 3,
      title: "Service",
      text: "Assistance in booking air and train tickets - Services for corporate clients - Visa services - Call a taxi",
      icon: <FaConciergeBell />,
    },
  ];

  const gallerySections = [
    {
      title: "Playground",
      component: <ChildrenPhoto />,
      icon: <FaUmbrellaBeach />,
    },
    {
      title: "Pool",
      component: <PoolPhoto />,
      icon: <FaUmbrellaBeach />,
    },
    {
      title: "Cafe",
      component: <CafePhoto />,
      icon: <FaConciergeBell />,
    },
  ];

  return (
    <div className="information-container">
      <div className="information-hero">
        <div className="information-text">
          <h3>Welcome to Valentina Guest House</h3>
          <p className="hero-subtitle">Your perfect getaway in Abkhazia</p>

          <div className="hero-description">
            <p>
              The rooms in our Guest House, located on the Black Sea coast, meet
              modern hotel business standards: equipped with comfortable beds,
              with good mattresses, convenient bathrooms with showers, air
              conditioners, LCD TVs. Kitchen area with all necessary equipment -
              a set of dishes, a refrigerator, a microwave, a kettle, an
              induction hob. You can refresh your clothes using the automatic
              washing machine located here.
            </p>
            <p>
              With us you can choose accommodation in rooms according to your
              wishes and needs: single; double; family triple; family quadruple;
              some rooms can provide extra beds. Upon request, guests are
              provided with toiletries and ironing accessories, a hair dryer, an
              iron, an ironing board. And of course, free Wi-Fi throughout the
              mini-hotel.
            </p>
          </div>
        </div>
      </div>

      <div className="features">
        <div className="features-grid">
          {points.map((point) => (
            <div key={point.id} className="feature">
              <div className="feature-icon">{point.icon}</div>
              <h4>{point.title}</h4>
              <p>{point.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-section">
        <div className="section-header">
          <h4>Photo Gallery</h4>
          <p>Explore our facilities and beautiful surroundings</p>
        </div>

        {gallerySections.map((section, index) => (
          <div key={index} className="gallery-category">
            <div className="category-header">
              <div className="category-icon">{section.icon}</div>
              <span>{section.title}</span>
            </div>
            {section.component}
          </div>
        ))}
      </div>
    </div>
  );
}
