import React from 'react'
import SLiderInform from '../SLiderInform/SLiderInform';
import childrenOne from '../../img/childrenOne.png';
import childrenTwo from '../../img/childrenTwo.png';
import childrenThree from '../../img/childrenThree.png';
import childrenFour from '../../img/childrenFour.png';


export default function ChildrenPhoto() {
   const child = [
      {
        id: 1,
        img: childrenOne,
      },
      {
        id: 2,
        img: childrenTwo,
      },
      {
        id: 3,
        img: childrenThree,
      },
  
      {
        id: 4,
        img: childrenFour,
      },
      {
        id: 5,
        img: childrenOne,
      },
      {
        id: 6,
        img: childrenTwo,
      },
    ];
  
    return (
      <div>
        <SLiderInform children={child} />
      </div>
    );
}
