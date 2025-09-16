import React from "react";
import SLiderInform from "../SLiderInform/SLiderInform";
import CafeOne from "./../../img/CafeOne.png";
import CafeTwo from "./../../img/CafeTwo.png";
import CafeThree from "./../../img/CafeThree.png";
import CafeFour from "./../../img/CafeFour.png";

export default function CafePhoto() {
  const cafe = [
    {
      id: 1,
      img: CafeOne,
    },
    {
      id: 2,
      img: CafeTwo,
    },
    {
      id: 3,
      img: CafeThree,
    },

    {
      id: 4,
      img: CafeFour,
    },
    {
      id: 5,
      img: CafeOne,
    },
    {
      id: 6,
      img: CafeTwo,
    },
  ];

  return (
    <div>
      <SLiderInform children={cafe} />
    </div>
  );
}
