import React from 'react'
import TopNavbarHouse from './../../img/TopNavbarHouse.png'
import EmailTopNavbar from './../../img/EmailTopNavbar.png'
import PhoneTopNavbar from './../../img/PhoneTopNavbar.png'
import './top_navbar.css'


export default function TopNavbar() {
  return (
    <div className='top_navbar_container'>
      <div className="house_top_navbar_location">
         <div className="house_top_navbar"><img src={TopNavbarHouse} alt="" /></div>
         <div className="location_top_navbar">Abkhazia, Tsandrypsh, Oktyabrskaya st., 492</div>   
      </div>
      <div className="envelope_top_navbar_email">
      <div className="envelope_top_navbar"><img src={EmailTopNavbar} alt="" /></div>
      <div className="email_top_navbar">booking@valentinahouse.ru</div>  
      </div>
      <div className="phone_top_navbar_number">
      <div className="phone_top_navbar"><img src={PhoneTopNavbar} alt="" /></div>
      <div className="number_top_navbar">8 (862) 279-56-89</div>  
      </div>
    </div>
  )
}
