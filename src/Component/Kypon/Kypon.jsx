import React, { useState } from "react";
import { FaTicketAlt, FaCheck } from "react-icons/fa";
import "./kypon.css";
import { toast } from 'react-toastify';

export default function Kypon({ rep, setrRep }) {
  const [kyponValue, setKyponValue] = useState("");
  const [isValid, setIsValid] = useState(null);

  const handleChange = (e) => {
    setKyponValue(e.target.value);
    setIsValid(null); // Reset validation on change
  };

  const handleClick = () => {
    if (kyponValue === "123" || kyponValue === "EEE123") {
      setIsValid(true);
      setKyponValue("");
    } else {
      setIsValid(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleClick();
    }
  };

  return (
    <div className="kypon-container">
      <div className={`kypon-card ${isValid === true ? "valid" : isValid === false ? "invalid" : ""}`}>
        <div className="kypon-header">
          <FaTicketAlt className="coupon-icon" />
          <h3>Have a coupon code?</h3>
        </div>
        
        <div className="kypon-input-group">
          <input
            type="text"
            className="kypon-input"
            placeholder="Enter coupon code"
            value={kyponValue}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
          />
          <button className="kypon-btn" onClick={handleClick}>
            <FaCheck className="btn-icon" />
            <span>Apply</span>
          </button>
        </div>
        
        {isValid === false && (
          <p className="error-message">Invalid coupon code. Please try again.</p>
        )}
      </div>
    </div>
  );
}