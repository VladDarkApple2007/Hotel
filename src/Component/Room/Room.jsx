import React, { useEffect, useState } from "react";
import { FaBed, FaUserFriends, FaArrowRight } from "react-icons/fa";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Rec from "./../../img/Rec.png";
import "./room.css";

export default function Room({rep, setrRep}) {
  const [room, setRoom] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Extract data from location or use defaults
  const peoples = location.state?.people || 1;
  const daysFrom = location.state?.dataFrom || "Select arrival date";
  const daysTo = location.state?.dataTo || "Select departure date";
  const peoplesCount = location.state?.people || "Select guests";
  const resultDay = location.state?.result || "0";

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://6772831eee76b92dd49287ea.mockapi.io/room");
      const result = await res.json();
      const filteredRooms = result.filter((room) => room.people >= peoples);
      setRoom(filteredRooms);
    };
    fetchData();
  }, [peoples]);


  return (
    <section className="room-section">
      <div className="room-container">
        {room.map((item) => (
          <div className="room-card" key={item.id}>
            <div className="room-image-container">
              <img className="room-image" src={item.img} alt={item.title} />
              <div className="room-badge">
                <FaBed className="badge-icon" />
                <span>{item.count} rooms available</span>
              </div>
            </div>
            <div className="room-content">
              <div className="room-header">
                <h3 className="room-title">{item.title}</h3>
                <p className="room-subtitle">{item.subtitle}</p>
              </div>

              <p className="room-description">{item.desc}</p>

              <div className="room-features">
                <div className="room-capacity">
                  <FaUserFriends className="capacity-icon" />
                  <span>Up to {item.people} guests</span>
                </div>
              </div>

              <div className="room-footer">
                <div className="room-pricing">
                  <p className="price-label">Starting from</p>
                  <p className="price-amount">{item.start} $</p>
                  <p className="price-note">Without meals</p>
                </div>

                <Link
                  to={`/product/${item.id}`}
                  state={{
                    peoplesCount,
                    dataFrom: daysFrom,
                    dataTo: daysTo,
                    result: resultDay
                  }}
                  className="room-button"
                >
                  <span>View Details</span>
                  <FaArrowRight className="button-icon" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}