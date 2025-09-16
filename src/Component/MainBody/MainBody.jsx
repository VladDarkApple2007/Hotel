import React from 'react';
import './main_body.css';
import Room from './Rooms/Room';
import DescHotel from './DescHotel/DescHotel';
import Reviews from './Reviews/Reviews';

export default function MainBody() {
  return (
    <div className="main_body_container">
      <Room/>
      <DescHotel/>
      <Reviews/>
    </div>
  );
}
