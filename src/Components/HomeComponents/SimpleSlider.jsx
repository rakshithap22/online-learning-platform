import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SimpleSlider() {
  return (
    <div className="slider-container">
      <Slider
        dots={true}
        arrows={true} 
        autoplay={true}
        autoplaySpeed={4000}
        infinite={true}
        slidesToShow={1}
        slidesToScroll={1}
      >
        <div>
          <img src="https://contentstatic.techgig.com/photo/83783212/a-career-guide-for-java-full-stack-developer.jpg?142209" alt="" />
        </div>
        <div>
          <img src="https://syntaxminds.com/wp-content/uploads/2024/10/python-fullstack-1024x614.jpg" alt="" />
        </div>
        <div>
          <img src="https://tse4.mm.bing.net/th/id/OIP.qRJrHmSeni1mLQMJxuFMdQHaEK?pid=Api&P=0&h=220" alt="" />
        </div>
        <div>
          <img src="https://miro.medium.com/max/725/1*P8aGpuAxcVXgO4m7cByVtA.jpeg" alt="" />
        </div>
        <div>
          <img src="https://i.pinimg.com/originals/ba/0e/b8/ba0eb82dbe74fb21925083c2ea7475b4.jpg" alt="" />
        </div>
      </Slider>
    </div>
  );
}

export default SimpleSlider;
