import React from 'react'
import SLiderInform from '../SLiderInform/SLiderInform';
import PoolOne from '../../img/PoolOne.png';
import PoolTwo from '../../img/PoolTwo.png';
import PoolThree from '../../img/PoolThree.png';
import PoolFour from '../../img/PoolFour.png';

export default function PoolPhoto() {
   const pool = [
      {
        id: 1,
        img: PoolOne,
      },
      {
        id: 2,
        img: PoolTwo,
      },
      {
        id: 3,
        img: PoolThree,
      },
  
      {
        id: 4,
        img: PoolFour,
      },
      {
        id: 5,
        img: PoolOne,
      },
      {
        id: 6,
        img: PoolTwo,
      },
    ];
  
    return (
      <div>
        <SLiderInform children={pool} />
      </div>
    );
}
