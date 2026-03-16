import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import first1 from "../assets/video_slider.mp4";
import second2 from "../assets/main-slider2.png";
import third3 from "../assets/main-slider3.png";

function Sliderr() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };
  return (
    <div style={{ width: "100%", height: "100%", margin: "auto" }}>
      <Slider {...settings}>
        <div>
         <video class="h-full w-full" autoPlay muted>
          <source src={first1} type="video/mp4" />
          </video>
        </div>
        <div>
          <img src={second2} alt="Slide 2" />
        </div>
        <div>
          <img src={third3} alt="Slide 3" />
        </div>
      </Slider>
    </div>
  );
}

export default Sliderr;
