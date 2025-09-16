import React from "react";
import "./../header.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Calendar({
  rr,
  to,
  days,
  resuYear,
  resuMon,
  setDate,
  daysActive,
  daysActiveTo,
  resuMonthIndex,
  handleDayClickTo,
  handleDayClick,
}) {
  const handlNext = () => {
    setDate((prev) => {
      const newDates = new Date(prev);
      newDates.setMonth(prev.getMonth() + 1);
      return newDates;
    });
  };
  const handlBack = () => {
    setDate((prev) => {
      const newDates = new Date(prev);
      newDates.setMonth(prev.getMonth() - 1);
      return newDates;
    });
  };

  //   let today = new Date();
  //   let res = today.toLocaleDateString("ru-RU");
  //   let compare = new Date(2025, 2, 8);
  //   let resCom = compare.toLocaleDateString("ru-RU");
  //   console.log("res:", res, " ", "resCom:", resCom)
  //   console.log(res > resCom)
  return (
    <div className="calendars">
      {rr && (
        <div className="calendar-from">
          <div className="calendar-from__month">
            <button className="calendar-nav-button" onClick={handlBack}>
              <FaChevronLeft />
            </button>
            <div className="calendar-month__current">
              {resuMon} {resuYear}
            </div>
            <button className="calendar-nav-button" onClick={handlNext}>
              <FaChevronRight />
            </button>
          </div>
          <div className="calendar-body">
            <div className="calendar-days">
              {days.map((day, index) => {
                const currentDay = new Date(resuYear, resuMonthIndex, day);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const IsPast = currentDay < today;
                return (
                  <div
                    key={index}
                    onClick={() => !IsPast && handleDayClickTo(index)}
                    className={`calendar-day ${
                      daysActive &&
                      daysActive.day === index &&
                      daysActive.month === resuMonthIndex &&
                      daysActive.year === resuYear
                        ? "active"
                        : ""
                    } ${IsPast ? "disabled" : ""}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {to && (
        <div className="calendar-to">
          <div className="calendar-to__month">
            <button className="calendar-nav-button" onClick={handlBack}>
              <FaChevronLeft />
            </button>
            <div className="calendar-month__current">
              {resuMon} {resuYear}
            </div>
            <button className="calendar-nav-button" onClick={handlNext}>
              <FaChevronRight />
            </button>
          </div>
          <div className="calendar-body">
            <div className="calendar-days">
              {days.map((day, index) => {
                const currentDay = new Date(resuYear, resuMonthIndex, day);
                const today = new Date();
                const IsPast = currentDay < today;
                return (
                  <div
                    key={index}
                    onClick={() => !IsPast && handleDayClick(index)}
                    className={`calendar-day ${
                      daysActiveTo &&
                      daysActiveTo.day === index &&
                      daysActiveTo.month === resuMonthIndex &&
                      daysActiveTo.year === resuYear
                        ? "active"
                        : ""
                    } ${IsPast ? "disabled" : ""}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
