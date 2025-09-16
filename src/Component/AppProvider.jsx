import React, { createContext, useState, useContext, useEffect } from "react";

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // State management variables

  // ПО СУТИ ВЕРНИ ВСЕ НАЗАД НЕ ДУМАЮ ЧТО НУЖНО БУДЕТ СОХРАНЯТЬ ЭТО ВСЕ

  const [valueto, setValueto] = useState("");
  const [valuefrom, setValuefrom] = useState("");
  const [reload, setReload] = useState(false);
  const [people, setPeople] = useState("");
  const [daysActive, setDaysActive] = useState();
  const [DataFrom, setDataFrom] = useState(0);
  const [daysActiveTo, setDaysActiveTo] = useState();
  const [monthIndex, setMonthIndex] = useState(0);
  const [yearIndex, setYearIndex] = useState(0);
  const [monthIndexTo, setMonthIndexTo] = useState(0);
  const [yearIndexTo, setYearIndexTo] = useState(0);
  return (
    <AppContext.Provider
      value={{
        valueto,
        setValueto,
        valuefrom,
        setValuefrom,
        reload,
        setReload,
        people,
        setPeople,
        DataFrom,
        setDataFrom,
        daysActive,
        setDaysActive,
        daysActiveTo,
        setDaysActiveTo,
        monthIndex,
        setMonthIndex,
        yearIndex,
        setYearIndex,
        setYearIndexTo,
        yearIndexTo,
        setMonthIndexTo,
        monthIndexTo
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// ПО СУТИ ВЕРНИ ВСЕ НАЗАД НЕ ДУМАЮ ЧТО НУЖНО БУДЕТ СОХРАНЯТЬ ЭТО ВСЕ
