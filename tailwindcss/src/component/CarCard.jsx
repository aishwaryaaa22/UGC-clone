import React from "react";
import CarData from "./api/CarData.json";
function CarCard() {
  // const newData=CarData.filter((item)=>item.price>=40000)
  const newData = CarData.sort((a, b) => b.price - a.price)
  return (
    <div>
      <ul>
        {CarData.map((item) => (
          <li>
            <p>Id:{item.id}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CarCard;
