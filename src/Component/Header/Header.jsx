import React, { useEffect, useState } from "react";
import "./header.css";
import { FaCalendarAlt, FaUserAlt } from "react-icons/fa";
import wave from "../../img/wave.png";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../AppProvider";
import Calendar from "./components/Calendar";
import { toast } from "react-toastify";

export default function Header() {
  const {
    valueto,
    setValueto,
    valuefrom,
    setValuefrom,
    people,
    setPeople,
    DataFrom,
    setDataFrom,
    daysActive,
    setDaysActive,
    daysActiveTo,
    reload,
    setDaysActiveTo,
    monthIndex,
  } = useAppContext();

  const [rr, setRR] = useState();
  const [to, setTo] = useState();
  const navigate = useNavigate();

  const [dates, setDate] = useState(new Date());

  const resuMon = dates.toLocaleString("en-US", { month: "long" });
  const resuYear = dates.getFullYear();
  const resuMonthIndex = dates.getMonth(); // число 0–11
  const daysInMonth = new Date(resuYear, resuMonthIndex, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const Month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const [ResultDays, setResultDays] = useState();
  // отдельная часть .........................
  const date = new Date(valuefrom);
  const dateLast = new Date(valueto);
  const mnth = date.toLocaleString("en-US", { day: "numeric", month: "long" });
  const mnthLast = dateLast.toLocaleString("en-US", {
    day: "numeric",
    month: "long",
  });
  //  .........................

  useEffect(() => {
    if (daysActive !== null) {
      const today = daysActive + 1;
      const month = Month[monthIndex];
      setDataFrom(`${today} ${month}`);
    }
  }, [daysActive, monthIndex]);
  useEffect(() => {
    if (valueto && valuefrom) {
      const date = new Date(valuefrom);
      const dateLast = new Date(valueto);

      if (!isNaN(date) && !isNaN(dateLast)) {
        const diffMs = date.getTime() - dateLast.getTime();
        const diffDays = diffMs / (1000 * 60 * 60 * 24);
        setResultDays(diffDays);
      }
    }
  }, [valueto, valuefrom]);

  const DaysActive = (index) => {
    if (daysActive === index) {
      setDaysActive(null);
    } else {
      setDaysActive(index);
    }
  };

  const handleDayClickTo = (day) => {
    setDaysActive({ day, month: resuMonthIndex, year: resuYear });
    setValueto(
      `${resuYear}-${resuMonthIndex + 1}-${String(day + 1).padStart(2, "0")}`
    );
  };

  const handleDayClick = (day) => {
    setDaysActiveTo({ day, month: resuMonthIndex, year: resuYear });
    setValuefrom(
      `${resuYear}-${resuMonthIndex + 1}-${String(day + 1).padStart(2, "0")}`
    );
  };

  const DaysActiveTo = (index) => {
    if (daysActiveTo === index) {
      setDaysActiveTo(null);
    } else {
      setDaysActiveTo(index);
    }
  };
  // отдельная часть .........................
  const HundleCheckRoom = () => {
    if (ResultDays < 0) {
      toast.error(
        "The check-out date cannot be earlier than the check-in date."
      ); // помилка
      return;
    }

    if (!valuefrom || !valueto) {
      toast.error("Fill in all dates");
      return;
    }
    //  .........................
  if (reload === true) {
    window.location.reload();
    window.scrollTo(0, 0);
  }
    // отдельная часть .........................
    if (people && DataFrom && mnth) {
      localStorage.setItem("people", people);
      localStorage.setItem("dataFrom", mnthLast);
      localStorage.setItem("dataTo", mnth);
      localStorage.setItem("result", ResultDays);

      navigate("/room", {
        state: {
          people: parseInt(people, 10),
          dataFrom: mnthLast,
          dataTo: mnth,
          result: ResultDays,
        },
      });
    }
  };

  //  .........................

  // отдельная часть

  const RR = (index) => {
    if (rr) {
      // Якщо це повторний клік, скидаємо значення
      setRR(null);
    } else {
      // Інакше встановлюємо індекс
      setRR(index);
    }
  };

  const To = (index) => {
    if (to) {
      // Якщо це повторний клік, скидаємо значення
      setTo(null);
    } else {
      // Інакше встановлюємо індекс
      setTo(index);
    }
  };

  console.log("valueFrom:", valuefrom);
  return (
    <>
      <header className="header_container">
        <div className="header_content">
          <div className="header_block_input">
            <div className="input_header_block">
              <label className="from_header">Arrival dates</label>

              <div className="input_header_from">
                <input
                  className="input_header"
                  type="text"
                  placeholder="2025-02-24"
                  value={valueto}
                  onChange={(e) => setValueto(e.target.value)}
                />
                <FaCalendarAlt
                  className="calendar_header"
                  onClick={(index) => RR(index)}
                />
              </div>
            </div>

            <div className="input_header_block">
              <label className="from_header">Departure dates</label>
              <div className="input_header_from">
                <input
                  className="input_header"
                  type="text"
                  placeholder="2025-02-30"
                  value={valuefrom}
                  onChange={(e) => setValuefrom(e.target.value)}
                />
                <FaCalendarAlt
                  className="calendar_header"
                  onClick={(index) => To(index)}
                />
              </div>
            </div>

            <div className="input_header_block">
              <label className="from_header">Guests</label>
              <div className="input_header_from">
                <input
                  className="input_header"
                  type="text"
                  placeholder="2"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                />
                <FaUserAlt className="personality_header" />
              </div>
            </div>

            <button className="button_header" onClick={HundleCheckRoom}>
              <span>Check Availability</span>
            </button>
          </div>
          <Calendar
            rr={rr}
            to={to}
            setDate={setDate}
            resuMon={resuMon}
            resuYear={resuYear}
            days={days}
            DaysActive={DaysActive}
            daysActiveTo={daysActiveTo}
            DaysActiveTo={DaysActiveTo}
            daysActive={daysActive}
            resuMonthIndex={resuMonthIndex}
            handleDayClickTo={handleDayClickTo}
            handleDayClick={handleDayClick}
          />
        </div>
      </header>

      <div className="wave_div">
        <img src={wave} alt="Decorative wave" />
      </div>
    </>
  );
}
