import React from 'react';
import { FaCalendarAlt, FaUserFriends, FaEdit } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import './data_client.css';

export default function DataClient() {
  const location = useLocation();
  const daysTo = location.state?.dataTo || localStorage.getItem('dataTo')|| "Not selected";
  const daysFrom = location.state?.dataFrom || localStorage.getItem('dataFrom') || "Not selected";
  const peoples = location.state?.people || localStorage.getItem('people') || "Not selected";
  const resultDay = location.state?.result || localStorage.getItem('result') || "0";

  let DayFloor = Math.floor(resultDay)
  return (
    <section className="data-client">
      <div className="data-client-container">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className="step active">
            <div className="step-number">1</div>
            <p className="step-title">Number and Price</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <p className="step-title">Reservation</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <p className="step-title">Payment</p>
          </div>
        </div>

        {/* Booking Details */}
        <div className="booking-details">
          <div className="detail-card">
            <div className="detail-icon">
              <FaCalendarAlt />
            </div>
            <div className="detail-content">
              <p className="detail-label">Duration</p>
              <p className="detail-value">{DayFloor} days</p>
            </div>
          </div>

          <div className="detail-card">
            <div className="detail-icon">
              <FaUserFriends />
            </div>
            <div className="detail-content">
              <p className="detail-label">Guests</p>
              <p className="detail-value">{peoples} adults</p>
            </div>
          </div>

          <div className="detail-card">
            <div className="detail-icon">
              <FaCalendarAlt />
            </div>
            <div className="detail-content">
              <p className="detail-label">Check-in</p>
              <p className="detail-value">{daysFrom}</p>
            </div>
          </div>

          <div className="detail-card">
            <div className="detail-icon">
              <FaCalendarAlt />
            </div>
            <div className="detail-content">
              <p className="detail-label">Check-out</p>
              <p className="detail-value">{daysTo}</p>
            </div>
          </div>

          <Link to="/" className="edit-button">
            <FaEdit className="edit-icon" />
            <span>Edit details</span>
          </Link>
        </div>
      </div>
    </section>
  );
}