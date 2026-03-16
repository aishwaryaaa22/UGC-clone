import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import m1 from "../assets/m1.png";
import logo5 from "../assets/logo-5.jpg";
import logo4 from "../assets/logo-4.jpg";
import logo3 from "../assets/logo-3.jpg";
import logo2 from "../assets/logo-2.jpg";
import logo1 from "../assets/logo-1.jpg";
import NTA from "../assets/NTA.jpg";
import PoP from "../assets/PoP.jpg";

function Grid6() {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 2000,
    cssEase: "linear",
  };

  return (
    <div>
      <div className="flex flex-col bg-white p-2 px-10 gap-4">
         <h2 class="text-center text-3xl font-bold mb-4 py-2">
          {" "}
          <span class="text-orange-600 items-center">Digital</span>{" "}
          <span class="text-slate-800">Initiatives</span>
        </h2>
        <div className="slider-container gap-4">
          <Slider {...settings}>
            <div className=" cursor-pointer transition">
                <img className="hover:shadow-md h-30 w-40"src={NTA}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md  h-30 w-40" src={logo1}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40" src={logo2}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40" src={logo3}/>
            </div>
             <div className=" cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40"  src={logo4}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40" src={logo5}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40" src={m1}/>
            </div>
             <div className="cursor-pointer transition">
                <img className=" hover:shadow-md h-30 w-40" src={PoP}/>
            </div>
          </Slider>
        </div>
      </div>
    </div>
  );
}

export default Grid6;
