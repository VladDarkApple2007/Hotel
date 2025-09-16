import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCity,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaChevronRight,
} from "react-icons/fa";
import "./order.css";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../../Component/AppProvider";

export default function Order() {
  const navigate = useNavigate();
  const [report, setReport] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isAgreed, setIsAgreed] = useState(false);
  const { people, setPeople } = useAppContext();

  const initialFormState = {
    surname: "",
    name: "",
    patronymic: "",
    email: "",
    homePhone: "",
    mobilePhone: "",
    city: "",
    specialRequests: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [orderData, setOrderData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "https://6772831eee76b92dd49287ea.mockapi.io/room"
      );
      const result = await res.json();
      setOrderData(result);
    };
    fetchData();
  }, []);

  const { id } = useParams();
  const propOrder = orderData.find((item) => item.id === id);
  const location = useLocation();
  const { peoplesCount, dataFrom, dataTo, result } = location.state || {};

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setReport(true);
      setCurrentStep(3);
    }
  };

  const handleFinish = () => {
    setFormData(initialFormState);
    navigate("/", { replace: true });
    window.location.reload();
  };

  const validateForm = () => {
    // Basic validation
    return (
      formData.name &&
      formData.surname &&
      formData.email &&
      formData.mobilePhone
    );
  };

  const steps = [
    { number: 1, label: "Room Selection", active: currentStep >= 1 },
    { number: 2, label: "Guest Information", active: currentStep >= 2 },
    { number: 3, label: "Confirmation", active: currentStep >= 3 },
  ];

  return (
    <section className="order-section">
      <div className="order-container">
        {/* Progress Steps */}
        <div className="progress-steps">
          {steps.map((step, index) => (
            <div key={index} className={`step ${step.active ? "active" : ""}`}>
              <div className="step-number">{step.number}</div>
              <div className="step-label">{step.label}</div>
              {index < steps.length - 1 && (
                <div className="step-connector"></div>
              )}
            </div>
          ))}
        </div>

        <form className="order-form" onSubmit={handleSubmit}>
          {/* Room Summary */}
          <div className="order-summary">
            <div className="summary-header">
              <h2>Valentina Guest House</h2>
              <div className="room-type">{propOrder?.people}-bed room</div>
            </div>

            <div className="price-display">
              <span className="price">{propOrder?.start} $</span>
              <span className="price-note">per night</span>
            </div>

            <div className="booking-details">
              <div className="detail-item">
                <FaCalendarAlt className="detail-icon" />
                <span>
                  {dataFrom} - {dataTo}
                </span>
              </div>
              <div className="detail-item">
                <FaUser className="detail-icon" />
                <span>{peoplesCount} adults</span>
              </div>
              <div className="detail-item">
                <span>{result} nights</span>
              </div>
            </div>
          </div>

          {/* Guest Information Form */}
          <div className="form-section">
            <h3>Guest Information</h3>

            <div className="form-grid">
              <div className="input-group">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Last Name *"
                  name="surname"
                  value={formData.surname}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="First Name *"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Middle Name"
                  name="patronymic"
                  value={formData.patronymic}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="E-mail *"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <FaPhone className="input-icon" />
                <input
                  type="tel"
                  placeholder="Home Phone"
                  name="homePhone"
                  value={formData.homePhone}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <FaPhone className="input-icon" />
                <input
                  type="tel"
                  placeholder="Mobile Phone *"
                  name="mobilePhone"
                  value={formData.mobilePhone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <FaCity className="input-icon" />
                <input
                  type="text"
                  placeholder="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="textarea-group">
              <label>Special Requests</label>
              <textarea
                placeholder="Any special requirements or preferences..."
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={isAgreed}
                onChange={(e) => setIsAgreed(e.target.checked)}
                required
              />
              <span className="checkmark"></span>I agree to pay later at the
              hotel
            </label>

            <button type="submit" className="submit-btn" disabled={!isAgreed}>
              <span>Proceed to Payment Details</span>
              <FaChevronRight />
            </button>
          </div>

          {/* Payment Report */}
          {report && (
            <div className="payment-report">
              <div className="report-header">
                <FaCheckCircle className="success-icon" />
                <h3>Booking Confirmation</h3>
              </div>

              <div className="report-details">
                <div className="guest-info">
                  <h4>Guest Information</h4>
                  <div className="info-grid">
                    <span>Full Name:</span>
                    <span>
                      {formData.name} {formData.surname}
                    </span>

                    <span>Email:</span>
                    <span>{formData.email}</span>

                    <span>Mobile:</span>
                    <span>{formData.mobilePhone}</span>
                  </div>
                </div>

                <div className="booking-info">
                  <h4>Booking Details</h4>
                  <div className="info-grid">
                    <span>Check-in:</span>
                    <span>{dataFrom}</span>

                    <span>Check-out:</span>
                    <span>{dataTo}</span>

                    <span>Payment Method:</span>
                    <span>Pay at Hotel</span>
                  </div>
                </div>
              </div>

              <div className="price-summary">
                <h4>Price Summary</h4>
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>
                      {propOrder?.people}-bed room for {result} nights
                    </span>
                    <span>{propOrder?.start} $</span>
                  </div>
                  <div className="price-row total">
                    <span>Total Amount</span>
                    <span>{propOrder?.start} $</span>
                  </div>
                  <div className="price-row">
                    <span>Deposit Required</span>
                    <span>{propOrder?.start} $</span>
                  </div>
                  <div className="price-row final">
                    <span>Amount to Pay at Hotel</span>
                    <span>{propOrder?.start} $</span>
                  </div>
                </div>
              </div>

              <label className="checkbox-label">
                <input type="checkbox" required />
                <span className="checkmark"></span>I agree with the Booking
                Rules and Privacy Policy
              </label>

              <Link to="/">
                <button className="finish-btn" onClick={handleFinish}>
                  Complete Booking
                </button>
              </Link>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
