import React, { useEffect, useState } from "react";
import { FaCalendarAlt, FaUserFriends, FaArrowRight, FaTicketAlt, FaCheck } from "react-icons/fa";
import "./productCart.css";
import SLiderInform from "../../Component/SLiderInform/SLiderInform";
import RoomPhotoOne from "../../img/RoomPhotoOne.png";
import RoomPhotoTwo from "../../img/RoomPhotoTwo.png";
import RoomPhotoThree from "../../img/RoomPhotoThree.png";
import RoomPhotoFour from "../../img/RoomPhotoFour.png";
import { Link, useLocation, useParams } from "react-router-dom";
import { toast } from 'react-toastify';

export default function ProductCart() {
  const child = [
    { id: 1, img: RoomPhotoOne },
    { id: 2, img: RoomPhotoTwo },
    { id: 3, img: RoomPhotoThree },
    { id: 4, img: RoomPhotoFour },
    { id: 5, img: RoomPhotoOne },
    { id: 6, img: RoomPhotoTwo },
  ];

  const location = useLocation();
  const { peoplesCount, dataFrom, dataTo, result } = location.state || {};
  const [productId, setProductId] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [isCouponValid, setIsCouponValid] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://6772831eee76b92dd49287ea.mockapi.io/room"
      );
      const result = await response.json();
      setProductId(result);
    };
    fetchData();
  }, []);

  const { id } = useParams();
  const product = productId.find((item) => item.id === id);
  console.log("productId:", productId)
  const handleTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCouponApply = () => {
    if (couponCode === "123" || couponCode === "EEE123") {
      setIsCouponValid(true);
      setCouponCode("");
      toast.success("Coupon applied successfully!");  
    } else {
      setIsCouponValid(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleCouponApply();
    }
  };

  return (
    <section className="product-cart-section">
      <div className="product-cart-container">
        {/* Progress Tracker */}
        <div className="progress-tracker">
          <div className="progress-step active">
            <div className="step-number">1</div>
            <div className="step-label">Room and Price</div>
          </div>
          <div className="progress-connector"></div>
          <div className="progress-step">
            <div className="step-number">2</div>
            <div className="step-label">Booking</div>
          </div>
          <div className="progress-connector"></div>
          <div className="progress-step">
            <div className="step-number">3</div>
            <div className="step-label">Payment</div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="booking-summary">
          <div className="summary-item">
            <FaCalendarAlt className="summary-icon" />
            <div className="summary-content">
              <div className="summary-label">Duration</div>
              <div className="summary-value">{result} nights</div>
            </div>
          </div>

          <div className="summary-item">
            <FaUserFriends className="summary-icon" />
            <div className="summary-content">
              <div className="summary-label">Guests</div>
              <div className="summary-value">{peoplesCount} adults</div>
            </div>
          </div>

          <div className="summary-item">
            <FaCalendarAlt className="summary-icon" />
            <div className="summary-content">
              <div className="summary-label">Check-in</div>
              <div className="summary-value">{dataFrom}</div>
            </div>
          </div>

          <div className="summary-item">
            <FaCalendarAlt className="summary-icon" />
            <div className="summary-content">
              <div className="summary-label">Check-out</div>
              <div className="summary-value">{dataTo}</div>
            </div>
          </div>

          <Link to={"/"} className="change-dates-btn">
            <span>Change</span>
            <FaArrowRight className="btn-icon" />
          </Link>
        </div>

        {/* Coupon Section */}
        <div className="coupon-section">
          <div className="coupon-card">
            <FaTicketAlt className="coupon-icon" />
            <input
              type="text"
              className="coupon-input"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="coupon-btn" onClick={handleCouponApply}>
              <FaCheck className="btn-icon" />
              <span>Apply</span>
            </button>
          </div>
          {isCouponValid === false && (
            <p className="coupon-error">Invalid coupon code</p>
          )}
        </div>

        {/* Product Details */}
        {product && (
          <div className="product-details">
            <div className="product-header">
              <h1>{product.title}</h1>
              <div className="product-badge">Popular Choice</div>
            </div>

            <div className="product-content">
              <div className="product-description">
                <p className="description-text">{product.p}</p>
                <p className="description-highlight">{product.span}</p>
              </div>

              <div className="product-features">
                <h3>Room Features</h3>
                <div className="features-grid">
                  <div className="feature-item">
                    <span className="feature-label">Amenities:</span>
                    <span className="feature-value">Set of bath accessories, mini-fridge, modern TV with cable channels, air conditioner</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-label">Room size:</span>
                    <span className="feature-value">11 m²</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-label">Beds:</span>
                    <span className="feature-value">2 single beds or 1 double bed</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-label">Payment:</span>
                    <span className="feature-value">30% deposit required</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Image Slider */}
        <div className="slider-section">
          <h3>Room Gallery</h3>
          <SLiderInform children={productId} id={id}/>
        </div>

        {/* Book Now Button */}
        <div className="booking-actions">
          <Link
            to={`/order/${id}`}
            state={{
              peoplesCount: peoplesCount,
              dataFrom: dataFrom,
              dataTo: dataTo,
              result: result,
            }}
          >
            <button className="book-now-btn" onClick={handleTop}>
              <span>Book Now</span>
              <FaArrowRight className="btn-icon" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}