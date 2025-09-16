import React from 'react';
import { FaUtensils, FaCoffee, FaFish, FaIceCream, FaChild } from 'react-icons/fa';
import './FullBoard.css';

export default function FullBoard() {
  const mealPlans = [
    {
      time: "08:00-10:00",
      title: "Breakfast",
      icon: <FaCoffee />,
      items: [
        "Fresh pastries and bread",
        "Scrambled eggs and omelets",
        "Porridge (oatmeal, buckwheat)",
        "Cheese platter",
        "Coffee, tea, fresh juices",
        "Seasonal fruits"
      ]
    },
    {
      time: "13:00-14:30",
      title: "Lunch",
      icon: <FaUtensils />,
      items: [
        "Fresh vegetable salads",
        "Traditional soup",
        "Main course (fish/meat)",
        "Side dishes (vegetables, grains)",
        "Local specialties",
        "Compote or lemonade"
      ]
    },
    {
      time: "19:00-20:30",
      title: "Dinner",
      icon: <FaFish />,
      items: [
        "Appetizers and salads",
        "Grilled hot dishes",
        "Seafood",
        "Steamed vegetables",
        "Dessert of the day",
        "Herbal tea"
      ]
    }
  ];

  const specialFeatures = [
    {
      icon: <FaChild />,
      title: "Children's Menu",
      description: "Special dishes for our youngest guests"
    },
    {
      icon: <FaIceCream />,
      title: "Desserts",
      description: "Daily fresh desserts and ice cream"
    },
    {
      icon: <FaUtensils />,
      title: "Local Cuisine",
      description: "Authentic Abkhazian dishes"
    }
  ];

  return (
    <section className="fullboard-section">
      <div className="fullboard-container">
        {/* Header */}
        <div className="fullboard-header">
          <h2>Full Board at Valentina Guest House</h2>
          <p className="fullboard-subtitle">
            Enjoy a true vacation without worrying about meals
          </p>
        </div>

        {/* Benefits */}
        <div className="benefits-section">
          <h3>Why Choose Full Board?</h3>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🍽️</div>
              <h4>Complete Relaxation</h4>
              <p>No need to search for restaurants or cook</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🌊</div>
              <h4>Sea View Dining</h4>
              <p>Enjoy meals with stunning Black Sea views</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👨‍🍳</div>
              <h4>Professional Chef</h4>
              <p>Meals prepared by experienced chefs</p>
            </div>
          </div>
        </div>

        {/* Meal Plans */}
        <div className="meal-plans">
          <h3>Daily Meal Schedule</h3>
          <div className="meals-grid">
            {mealPlans.map((meal, index) => (
              <div key={index} className="meal-card">
                <div className="meal-header">
                  <div className="meal-icon">
                    {meal.icon}
                  </div>
                  <div className="meal-time">
                    <h4>{meal.title}</h4>
                    <span>{meal.time}</span>
                  </div>
                </div>
                
                <ul className="meal-items">
                  {meal.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="meal-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Special Features */}
        <div className="special-features">
          <h3>Special Features</h3>
          <div className="features-grid">
            {specialFeatures.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <div className="feature-content">
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Info */}
        <div className="pricing-section">
          <div className="pricing-card">
            <h4>Full Board Pricing</h4>
            <div className="price">$25 / day</div>
            <div className="price-details">
              <p>• Children under 6: Free</p>
              <p>• Children 6-12 years: 50% discount</p>
              <p>• Includes 3 meals daily</p>
              <p>• Non-alcoholic beverages included</p>
            </div>
            <button className="booking-btn">
              Book with Full Board
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}