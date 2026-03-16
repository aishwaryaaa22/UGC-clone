import React from 'react'

function loop() {
    const carData=[{
    Name:"swift",
    price:"25l",
    brand: "maruti"
    }];
  return (
    <div>
        {carData.map((item, index)=>(
            <div key={index}>
                <p>CarName: {item.Name}</p>
                <img src={item.imgurl}/>
            </div>
        ))}
    </div>
  )
}

export default loop