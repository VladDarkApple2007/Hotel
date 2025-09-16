import React, { useState } from 'react'
import DataClient from '../Component/DataClient/DataClient'
import Kypon from '../Component/Kypon/Kypon'
import Room from '../Component/Room/Room'

export default function  PriceRoom() {

  const [rep, setrRep] = useState([])
  
  return (
    <div className='price-room'>
      <div className="price-room__container">
        <DataClient/>
        <Kypon rep={rep} setrRep={setrRep}/>
        <Room rep={rep} setrRep={setrRep}/>
      </div>
    </div>
  )
}
