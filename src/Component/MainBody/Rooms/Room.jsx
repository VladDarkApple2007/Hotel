import React from "react";
import "./room.css";
import twice_room from "../../../img/twice_room.png";
import family_room from "../../../img/family_room.png";
import deluxe_room from "../../../img/deluxe_room.png";
import deluxeplus_room from "../../../img/deluxeplus_room.png";

export default function Room() {
  const rooms = [
    {
      id: 1,
      name: "Double Room",
      image: twice_room,
      description: "Spacious 25m² room with queen-size bed, work desk, and modern bathroom. Perfect for couples or business travelers. Includes free WiFi and air conditioning.",
      price: "€120/night"
    },
    {
      id: 2,
      name: "Family Room",
      image: family_room,
      description: "35m² comfortable space with one double bed and two single beds. Ideal for families with children. Features a mini-fridge and seating area.",
      price: "€180/night"
    },
    {
      id: 3,
      name: "Deluxe Room",
      image: deluxe_room,
      description: "Luxurious 30m² room with king-size bed, premium linens, and marble bathroom. Enjoy stunning city views and complimentary minibar.",
      price: "€220/night"
    },
    {
      id: 4,
      name: "Deluxe Plus Suite",
      image: deluxeplus_room,
      description: "Our premium 45m² suite features a separate living area, jacuzzi, and balcony. Includes concierge service and breakfast buffet.",
      price: "€320/night"
    }
  ];

  return (
    <section className="room_hotel_main">
      <h2 className="our_room_main">OUR ROOMS</h2>
      <div className="room_main">
        {rooms.map((room) => (
          <article key={room.id} className="describe_twice_room">
            <figure className="twice_room">
              <img src={room.image} alt={room.name} />
            </figure>
            <div className="black_block">
              <h3>{room.name}</h3>
              <p>{room.description}</p>
              <div className="price">{room.price}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}